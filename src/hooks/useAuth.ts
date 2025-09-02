import { useState, useEffect } from 'react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { User } from '../types';
import { AuthService } from '../services/authService';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérifier la session existante
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session?.user) {
          await loadUserProfile(session.user.id);
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          await loadUserProfile(session.user.id);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setIsAuthenticated(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const loadUserProfile = async (userId: string) => {
    try {
      const { data: userData, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;

      if (userData) {
        const formattedUser: User = {
          id: userData.id,
          phone: userData.phone,
          email: userData.email,
          name: userData.name,
          country: userData.country,
          balance_deposit: userData.balance_deposit || 0,
          balance_withdrawal: userData.balance_withdrawal || 0,
          total_invested: userData.total_invested || 0,
          referral_code: userData.referral_code,
          referred_by: userData.referred_by,
          is_active: userData.is_active,
          is_blocked: userData.is_blocked,
          created_at: userData.created_at,
        };

        setUser(formattedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du profil:', error);
      setIsAuthenticated(false);
    }
  };

  const login = async (phone: string, password: string): Promise<void> => {
    try {
      setIsLoading(true);
      
      // Utiliser le service d'authentification
      const result = await AuthService.login(phone, password);
      
      if (!result.success) {
        throw new Error(result.error);
      }

      // Connecter avec Supabase Auth en utilisant l'email comme identifiant
      const email = `${phone}@temp.local`; // Email temporaire basé sur le téléphone
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        // Si l'utilisateur n'existe pas dans Supabase Auth, le créer
        if (error.message.includes('Invalid login credentials')) {
          const { error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                phone: phone,
                user_id: result.user.id
              }
            }
          });
          
          if (signUpError) throw signUpError;
          
          // Réessayer la connexion
          const { error: retryError } = await supabase.auth.signInWithPassword({
            email,
            password
          });
          
          if (retryError) throw retryError;
        } else {
          throw error;
        }
      }

      // Le profil sera chargé automatiquement par onAuthStateChange
    } catch (error: any) {
      console.error('Erreur de connexion:', error);
      throw new Error(error.message || 'Erreur de connexion');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (
    phone: string, 
    password: string, 
    name: string, 
    inviteCode: string, 
    otp: string, 
    country: string
  ): Promise<void> => {
    try {
      setIsLoading(true);
      
      // Utiliser le service d'authentification
      const result = await AuthService.register({
        phone,
        password,
        name,
        country,
        referralCode: inviteCode
      });
      
      if (!result.success) {
        throw new Error(result.error);
      }

      // Créer l'utilisateur dans Supabase Auth
      const email = `${phone}@temp.local`;
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            phone: phone,
            name: name,
            user_id: result.user.id
          }
        }
      });

      if (error) throw error;

      // Le profil sera chargé automatiquement par onAuthStateChange
    } catch (error: any) {
      console.error('Erreur d\'inscription:', error);
      throw new Error(error.message || 'Erreur d\'inscription');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
  };
};