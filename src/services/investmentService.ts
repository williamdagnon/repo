import { supabase } from '../lib/supabase';
import { VIPPackage, StakingPlan, VIPInvestment, StakingInvestment } from '../types';

export class InvestmentService {
  // Récupérer tous les packages VIP actifs
  static async getVIPPackages() {
    try {
      const { data, error } = await supabase
        .from('vip_packages')
        .select('*')
        .eq('is_active', true)
        .order('min_amount', { ascending: true });

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Packages VIP récupérés avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la récupération des packages VIP'
      };
    }
  }

  // Récupérer tous les plans de staking actifs
  static async getStakingPlans() {
    try {
      const { data, error } = await supabase
        .from('staking_plans')
        .select('*')
        .eq('is_active', true)
        .order('duration_days', { ascending: true });

      if (error) throw error;

      return {
        success: true,
        data: data || [],
        message: 'Plans de staking récupérés avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la récupération des plans de staking'
      };
    }
  }

  // Créer un investissement VIP
  static async createVIPInvestment(userId: string, packageId: string, amount: number) {
    try {
      // Vérifier le package VIP
      const { data: vipPackage, error: packageError } = await supabase
        .from('vip_packages')
        .select('*')
        .eq('id', packageId)
        .eq('is_active', true)
        .single();

      if (packageError || !vipPackage) {
        throw new Error('Package VIP non trouvé ou inactif');
      }

      // Vérifier les montants
      if (amount < vipPackage.min_amount || amount > vipPackage.max_amount) {
        throw new Error(`Montant doit être entre ${vipPackage.min_amount} et ${vipPackage.max_amount} FCFA`);
      }

      // Vérifier le solde utilisateur
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('balance_deposit')
        .eq('id', userId)
        .single();

      if (userError || !user) {
        throw new Error('Utilisateur non trouvé');
      }

      if (user.balance_deposit < amount) {
        throw new Error('Solde insuffisant');
      }

      // Calculer les revenus quotidiens
      const dailyEarnings = (amount * vipPackage.daily_rate) / 100;

      // Créer l'investissement
      const { data: investment, error: investmentError } = await supabase
        .from('vip_investments')
        .insert({
          user_id: userId,
          package_id: packageId,
          package_name: vipPackage.name,
          amount,
          daily_earnings: dailyEarnings,
        })
        .select()
        .single();

      if (investmentError) throw investmentError;

      // Déduire le montant du solde et mettre à jour total_invested
      const { error: updateError } = await supabase
        .from('users')
        .update({
          balance_deposit: user.balance_deposit - amount,
          total_invested: supabase.sql`total_invested + ${amount}`,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (updateError) throw updateError;

      // Créer la transaction
      await supabase
        .from('transactions')
        .insert({
          user_id: userId,
          type: 'investment',
          amount,
          status: 'completed',
          reference: `VIP-${investment.id.substring(0, 8)}`
        });

      // Traiter les commissions de parrainage
      await this.processReferralCommissions(userId, amount);

      return {
        success: true,
        data: investment,
        message: 'Investissement VIP créé avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la création de l\'investissement VIP'
      };
    }
  }

  // Créer un investissement staking
  static async createStakingInvestment(userId: string, planId: string, amount: number) {
    try {
      // Vérifier le plan de staking
      const { data: stakingPlan, error: planError } = await supabase
        .from('staking_plans')
        .select('*')
        .eq('id', planId)
        .eq('is_active', true)
        .single();

      if (planError || !stakingPlan) {
        throw new Error('Plan de staking non trouvé ou inactif');
      }

      // Vérifier le montant minimum
      if (amount < stakingPlan.min_amount) {
        throw new Error(`Montant minimum: ${stakingPlan.min_amount} FCFA`);
      }

      // Vérifier le solde utilisateur
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('balance_deposit')
        .eq('id', userId)
        .single();

      if (userError || !user) {
        throw new Error('Utilisateur non trouvé');
      }

      if (user.balance_deposit < amount) {
        throw new Error('Solde insuffisant');
      }

      // Calculer les revenus quotidiens et la date de déblocage
      const dailyEarnings = (amount * stakingPlan.daily_rate) / 100;
      const unlockDate = new Date();
      unlockDate.setDate(unlockDate.getDate() + stakingPlan.duration_days);

      // Créer l'investissement
      const { data: investment, error: investmentError } = await supabase
        .from('staking_investments')
        .insert({
          user_id: userId,
          plan_id: planId,
          plan_name: stakingPlan.name,
          amount,
          daily_earnings: dailyEarnings,
          unlock_date: unlockDate.toISOString(),
        })
        .select()
        .single();

      if (investmentError) throw investmentError;

      // Déduire le montant du solde et mettre à jour total_invested
      const { error: updateError } = await supabase
        .from('users')
        .update({
          balance_deposit: user.balance_deposit - amount,
          total_invested: supabase.sql`total_invested + ${amount}`,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (updateError) throw updateError;

      // Créer la transaction
      await supabase
        .from('transactions')
        .insert({
          user_id: userId,
          type: 'investment',
          amount,
          status: 'completed',
          reference: `STAKE-${investment.id.substring(0, 8)}`
        });

      // Traiter les commissions de parrainage
      await this.processReferralCommissions(userId, amount);

      return {
        success: true,
        data: investment,
        message: 'Investissement staking créé avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la création de l\'investissement staking'
      };
    }
  }

  // Récupérer les investissements d'un utilisateur
  static async getUserInvestments(userId: string) {
    try {
      // Récupérer les investissements VIP
      const { data: vipInvestments, error: vipError } = await supabase
        .from('vip_investments')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (vipError) throw vipError;

      // Récupérer les investissements staking
      const { data: stakingInvestments, error: stakingError } = await supabase
        .from('staking_investments')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (stakingError) throw stakingError;

      return {
        success: true,
        data: {
          vip: vipInvestments || [],
          staking: stakingInvestments || []
        },
        message: 'Investissements récupérés avec succès'
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Erreur lors de la récupération des investissements'
      };
    }
  }

  // Traiter les commissions de parrainage
  private static async processReferralCommissions(userId: string, amount: number) {
    try {
      // Appeler l'edge function pour traiter les commissions
      const { error } = await supabase.functions.invoke('process-referral-bonuses', {
        body: {
          user_id: userId,
          investment_amount: amount
        }
      });

      if (error) {
        console.error('Erreur lors du traitement des commissions:', error);
      }
    } catch (error) {
      console.error('Erreur lors du traitement des commissions:', error);
    }
  }
}