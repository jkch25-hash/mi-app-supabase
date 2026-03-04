import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://uxklihjnxqtfbayqklyp.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV4a2xpaGpueHF0ZmJheXFrbHlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI1OTQ0MTAsImV4cCI6MjA4ODE3MDQxMH0.apgRIEhv01DT2T6uJaQvyyQ2A6UcNcefih7QuBDTsEY'

const supabase = createClient(supabaseUrl, supabaseKey)

console.log("URL:", supabaseUrl)
console.log("KEY LENGTH:", supabaseKey.length)

async function test() {
  const { data, error } = await supabase.from('estudiantes').select('*')
  console.log("DATA:", data)
  console.log("ERROR:", error)
}

test()