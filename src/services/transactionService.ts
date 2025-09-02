import { supabase } from '../lib/supabase';
import { Transaction } from '../types';

export class TransactionService {
  // Créer une demande de dépôt
  static async createDeposit(userId: string, amount: number, method: string, reference?: string) {
    try {
      // Vérifier les paramètres de la plateforme
      const { data: minDepositSetting } = await supabase
        .from('platform_settings')
        .select('value')
        .eq('key', 'min_deposit')
        .single();

      const minDeposit = minDepositSetting?.value || 3000;

      if (amount < minDeposit) {
        throw new Error(`Montant minimum de dépôt: ${minDeposit} FCFA`);
      }

      // Créer la transaction
      const { data: transaction, error } = await supabase
        .from('transactions')
        .insert({
          user_id: userId,
          type: 'deposit',
          method,
          amount,
          status: 'pending',
          reference: reference || `DEP-${Date.now()}`
        })
        .select()
        .single();

      if (error) throw error;

      return {
        success: true,
        data: transaction,
        message: 'Demande de dépôt créée avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la création du dépôt'
      };
    }
  }

  // Créer une demande de retrait
  static async createWithdrawal(userId: string, amount: number, method: string, transactionPassword: string) {
    try {
      // Vérifier le mot de passe de transaction
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('balance_withdrawal, transaction_password_hash')
        .eq('id', userId)
        .single();

      if (userError || !user) {
        throw new Error('Utilisateur non trouvé');
      }

      if (!user.transaction_password_hash) {
        throw new Error('Mot de passe de transaction non configuré');
      }

      // Vérifier le mot de passe (à implémenter avec bcrypt côté serveur)
      // const isValidPassword = await bcrypt.compare(transactionPassword, user.transaction_password_hash);
      // if (!isValidPassword) {
      //   throw new Error('Mot de passe de transaction incorrect');
      // }

      // Vérifier les paramètres de la plateforme
      const { data: settings } = await supabase
        .from('platform_settings')
        .select('key, value')
        .in('key', ['min_withdrawal', 'withdrawal_fee_rate', 'withdrawal_hours']);

      const settingsMap = settings?.reduce((acc, setting) => {
        acc[setting.key] = setting.value;
        return acc;
      }, {} as any) || {};

      const minWithdrawal = settingsMap.min_withdrawal || 1000;
      const feeRate = settingsMap.withdrawal_fee_rate || 10;
      const withdrawalHours = settingsMap.withdrawal_hours || { start: 8, end: 17 };

      // Vérifier le montant minimum
      if (amount < minWithdrawal) {
        throw new Error(`Montant minimum de retrait: ${minWithdrawal} FCFA`);
      }

      // Vérifier les heures de retrait
      const now = new Date();
      const currentHour = now.getHours();
      if (currentHour < withdrawalHours.start || currentHour >= withdrawalHours.end) {
        throw new Error(`Retraits autorisés de ${withdrawalHours.start}h à ${withdrawalHours.end}h`);
      }

      // Calculer les frais
      const fees = (amount * feeRate) / 100;
      const totalAmount = amount + fees;

      // Vérifier le solde
      if (user.balance_withdrawal < totalAmount) {
        throw new Error('Solde insuffisant (frais inclus)');
      }

      // Vérifier s'il y a déjà un retrait en cours aujourd'hui
      const today = new Date().toISOString().split('T')[0];
      const { data: existingWithdrawal } = await supabase
        .from('transactions')
        .select('id')
        .eq('user_id', userId)
        .eq('type', 'withdrawal')
        .eq('status', 'pending')
        .gte('created_at', `${today}T00:00:00.000Z`)
        .lt('created_at', `${today}T23:59:59.999Z`)
        .single();

      if (existingWithdrawal) {
        throw new Error('Vous avez déjà une demande de retrait en cours aujourd\'hui');
      }

      // Créer la transaction
      const { data: transaction, error } = await supabase
        .from('transactions')
        .insert({
          user_id: userId,
          type: 'withdrawal',
          method,
          amount,
          fees,
          status: 'pending',
          reference: `WTH-${Date.now()}`
        })
        .select()
        .single();

      if (error) throw error;

      // Déduire temporairement du solde (sera restauré si rejeté)
      await supabase
        .from('users')
        .update({
          balance_withdrawal: user.balance_withdrawal - totalAmount,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      return {
        success: true,
        data: transaction,
        message: 'Demande de retrait créée avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la création du retrait'
      };
    }
  }

  // Récupérer les transactions d'un utilisateur
  static async getUserTransactions(userId: string, type?: string, limit = 50) {
    try {
      let query = supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (type) {
        query = query.eq('type', type);
      }

      const { data, error } = await query;

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Transactions récupérées avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la récupération des transactions'
      };
    }
  }

  // Approuver une transaction (Admin)
  static async approveTransaction(transactionId: string, adminNotes?: string) {
    try {
      // Récupérer la transaction
      const { data: transaction, error: transactionError } = await supabase
        .from('transactions')
        .select('*')
        .eq('id', transactionId)
        .single();

      if (transactionError || !transaction) {
        throw new Error('Transaction non trouvée');
      }

      if (transaction.status !== 'pending') {
        throw new Error('Transaction déjà traitée');
      }

      // Mettre à jour la transaction
      const { error: updateError } = await supabase
        .from('transactions')
        .update({
          status: 'approved',
          admin_notes: adminNotes,
          processed_at: new Date().toISOString()
        })
        .eq('id', transactionId);

      if (updateError) throw updateError;

      // Si c'est un dépôt, créditer le solde
      if (transaction.type === 'deposit') {
        await supabase
          .from('users')
          .update({
            balance_deposit: supabase.sql`balance_deposit + ${transaction.amount}`,
            updated_at: new Date().toISOString()
          })
          .eq('id', transaction.user_id);
      }

      return {
        success: true,
        message: 'Transaction approuvée avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de l\'approbation'
      };
    }
  }

  // Rejeter une transaction (Admin)
  static async rejectTransaction(transactionId: string, adminNotes?: string) {
    try {
      // Récupérer la transaction
      const { data: transaction, error: transactionError } = await supabase
        .from('transactions')
        .select('*')
        .eq('id', transactionId)
        .single();

      if (transactionError || !transaction) {
        throw new Error('Transaction non trouvée');
      }

      if (transaction.status !== 'pending') {
        throw new Error('Transaction déjà traitée');
      }

      // Mettre à jour la transaction
      const { error: updateError } = await supabase
        .from('transactions')
        .update({
          status: 'rejected',
          admin_notes: adminNotes,
          processed_at: new Date().toISOString()
        })
        .eq('id', transactionId);

      if (updateError) throw updateError;

      // Si c'est un retrait, restaurer le solde
      if (transaction.type === 'withdrawal') {
        const totalAmount = transaction.amount + transaction.fees;
        await supabase
          .from('users')
          .update({
            balance_withdrawal: supabase.sql`balance_withdrawal + ${totalAmount}`,
            updated_at: new Date().toISOString()
          })
          .eq('id', transaction.user_id);
      }

      return {
        success: true,
        message: 'Transaction rejetée avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors du rejet'
      };
    }
  }

  // Récupérer les statistiques des transactions
  static async getTransactionStats(userId?: string) {
    try {
      let baseQuery = supabase.from('transactions').select('type, amount, status');
      
      if (userId) {
        baseQuery = baseQuery.eq('user_id', userId);
      }

      const { data, error } = await baseQuery;

      if (error) throw error;

      const stats = {
        total_deposits: 0,
        total_withdrawals: 0,
        pending_deposits: 0,
        pending_withdrawals: 0,
        approved_deposits: 0,
        approved_withdrawals: 0,
        total_transactions: data?.length || 0
      };

      data?.forEach(transaction => {
        if (transaction.type === 'deposit') {
          stats.total_deposits += transaction.amount;
          if (transaction.status === 'pending') stats.pending_deposits += transaction.amount;
          if (transaction.status === 'approved') stats.approved_deposits += transaction.amount;
        } else if (transaction.type === 'withdrawal') {
          stats.total_withdrawals += transaction.amount;
          if (transaction.status === 'pending') stats.pending_withdrawals += transaction.amount;
          if (transaction.status === 'approved') stats.approved_withdrawals += transaction.amount;
        }
      });

      return {
        success: true,
        data: stats,
        message: 'Statistiques récupérées avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la récupération des statistiques'
      };
    }
  }
}