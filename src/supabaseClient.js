// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

// Substitua pelos valores que você encontra em: 
// Project Settings > API no seu painel do Supabase
const supabaseUrl = 'https://lztavjzjmxmdgmtzrtuy.supabase.co'
const supabaseAnonKey = 'sb_publishable_EUrbaLq0jv2PG7GPzDhi6Q_TxcDLOlb'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)