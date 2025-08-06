require('dotenv').config({ path: './config.env' });
const bcrypt = require('bcryptjs');
const supabase = require('./config/supabase');

async function setupAdminUser() {
  try {
    console.log('Setting up admin user...');
    
    // Check if admin user already exists
    const { data: existingUser, error: checkError } = await supabase
      .from('users')
      .select('*')
      .eq('username', 'admin')
      .single();
    
    if (existingUser) {
      console.log('✅ Admin user already exists!');
      return;
    }
    
    // Create admin user
    const hashedPassword = await bcrypt.hash('password', 10);
    
    const { data: newUser, error } = await supabase
      .from('users')
      .insert([
        {
          username: 'admin',
          email: 'admin@clientart.com',
          password: hashedPassword,
          role: 'admin'
        }
      ])
      .select()
      .single();
    
    if (error) {
      console.error('❌ Error creating admin user:', error);
      return;
    }
    
    console.log('✅ Admin user created successfully!');
    console.log('Username: admin');
    console.log('Password: password');
    
  } catch (error) {
    console.error('❌ Setup failed:', error);
  }
}

// Run the setup
setupAdminUser(); 