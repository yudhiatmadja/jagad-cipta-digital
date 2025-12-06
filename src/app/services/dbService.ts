import { supabase } from './supabaseClient';
import { ContactFormData, ProjectEstimationParams } from '../types';

/**
 * DATABASE SERVICE
 * 
 * This service acts as an abstraction layer. 
 * If Supabase is configured, it sends data there.
 * If not, it simulates a successful DB operation (for demo purposes).
 */

export const saveContactMessage = async (data: ContactFormData): Promise<{ success: boolean; error?: string }> => {
  console.log("Attempting to save contact message:", data);

  // 1. If Supabase is connected
  if (supabase) {
    const { error } = await supabase
      .from('messages') // Assuming you have a 'messages' table
      .insert([
        { 
          name: data.name, 
          email: data.email, 
          company: data.company, 
          message: data.message,
          created_at: new Date()
        }
      ]);

    if (error) {
      console.error('Supabase Error:', error);
      return { success: false, error: error.message };
    }
    return { success: true };
  }

  // 2. Demo Mode (Mock)
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log(">> [MOCK DB] Contact Message Saved:", data);
  return { success: true };
};

export const saveProjectEstimation = async (params: ProjectEstimationParams, result: string): Promise<{ success: boolean; error?: string }> => {
  // 1. If Supabase is connected
  if (supabase) {
    const { error } = await supabase
      .from('estimations') // Assuming you have an 'estimations' table
      .insert([
        { 
          type: params.type,
          features: params.features,
          deadline: params.deadline,
          ai_result: result,
          created_at: new Date()
        }
      ]);

    if (error) {
      console.error('Supabase Error:', error);
      return { success: false, error: error.message };
    }
    return { success: true };
  }

  // 2. Demo Mode (Mock)
  console.log(">> [MOCK DB] Estimation Saved:", { params, result });
  return { success: true };
};