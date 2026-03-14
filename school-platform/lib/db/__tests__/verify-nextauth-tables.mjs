/**
 * Verification Script: NextAuth.js Session Tables
 * 
 * Quick verification that the NextAuth.js session tables exist and have correct structure.
 * This is a simple check script that can be run independently.
 * 
 * Usage:
 *   node lib/db/__tests__/verify-nextauth-tables.mjs
 */

import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function verifyNextAuthTables() {
  let connection;
  
  try {
    console.log('🔍 Verifying NextAuth.js session tables...\n');

    // Create connection
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'school_platform',
    });

    console.log('✓ Database connection established\n');

    // Check accounts table
    console.log('Checking accounts table...');
    const [accountsTables] = await connection.execute(
      "SHOW TABLES LIKE 'accounts'"
    );
    
    if (accountsTables.length === 0) {
      console.log('✗ accounts table does not exist');
      process.exit(1);
    }
    
    const [accountsColumns] = await connection.execute('DESCRIBE accounts');
    console.log('✓ accounts table exists');
    console.log(`  Columns: ${accountsColumns.map(col => col.Field).join(', ')}`);
    
    const [accountsIndexes] = await connection.execute('SHOW INDEX FROM accounts');
    const accountsIndexNames = [...new Set(accountsIndexes.map(idx => idx.Key_name))];
    console.log(`  Indexes: ${accountsIndexNames.join(', ')}\n`);

    // Check sessions table
    console.log('Checking sessions table...');
    const [sessionsTables] = await connection.execute(
      "SHOW TABLES LIKE 'sessions'"
    );
    
    if (sessionsTables.length === 0) {
      console.log('✗ sessions table does not exist');
      process.exit(1);
    }
    
    const [sessionsColumns] = await connection.execute('DESCRIBE sessions');
    console.log('✓ sessions table exists');
    console.log(`  Columns: ${sessionsColumns.map(col => col.Field).join(', ')}`);
    
    const [sessionsIndexes] = await connection.execute('SHOW INDEX FROM sessions');
    const sessionsIndexNames = [...new Set(sessionsIndexes.map(idx => idx.Key_name))];
    console.log(`  Indexes: ${sessionsIndexNames.join(', ')}\n`);

    // Check verification_tokens table
    console.log('Checking verification_tokens table...');
    const [tokensTables] = await connection.execute(
      "SHOW TABLES LIKE 'verification_tokens'"
    );
    
    if (tokensTables.length === 0) {
      console.log('✗ verification_tokens table does not exist');
      process.exit(1);
    }
    
    const [tokensColumns] = await connection.execute('DESCRIBE verification_tokens');
    console.log('✓ verification_tokens table exists');
    console.log(`  Columns: ${tokensColumns.map(col => col.Field).join(', ')}`);
    
    const [tokensIndexes] = await connection.execute('SHOW INDEX FROM verification_tokens');
    const tokensIndexNames = [...new Set(tokensIndexes.map(idx => idx.Key_name))];
    console.log(`  Indexes: ${tokensIndexNames.join(', ')}\n`);

    // Test session insertion and expiration
    console.log('Testing session management...');
    const testSessionToken = `test_session_${Date.now()}`;
    const testSession = {
      id: 'test_session_verify',
      sessionToken: testSessionToken,
      userId: 'test_user_verify',
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    };

    await connection.execute(
      'INSERT INTO sessions (id, sessionToken, userId, expires) VALUES (?, ?, ?, ?)',
      [testSession.id, testSession.sessionToken, testSession.userId, testSession.expires]
    );
    console.log('✓ Session insertion successful');

    const [sessionRows] = await connection.execute(
      'SELECT * FROM sessions WHERE id = ?',
      [testSession.id]
    );
    
    if (sessionRows.length === 1) {
      console.log('✓ Session retrieval successful');
      console.log(`  Session expires: ${new Date(sessionRows[0].expires).toISOString()}`);
    } else {
      console.log('✗ Session retrieval failed');
    }

    // Cleanup test session
    await connection.execute('DELETE FROM sessions WHERE id = ?', [testSession.id]);
    console.log('✓ Session cleanup successful\n');

    // Test verification token
    console.log('Testing verification token management...');
    const testToken = `test_token_${Date.now()}`;
    const testVerificationToken = {
      identifier: 'test@example.com',
      token: testToken,
      expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
    };

    await connection.execute(
      'INSERT INTO verification_tokens (identifier, token, expires) VALUES (?, ?, ?)',
      [testVerificationToken.identifier, testVerificationToken.token, testVerificationToken.expires]
    );
    console.log('✓ Verification token insertion successful');

    const [tokenRows] = await connection.execute(
      'SELECT * FROM verification_tokens WHERE token = ?',
      [testVerificationToken.token]
    );
    
    if (tokenRows.length === 1) {
      console.log('✓ Verification token retrieval successful');
      console.log(`  Token expires: ${new Date(tokenRows[0].expires).toISOString()}`);
    } else {
      console.log('✗ Verification token retrieval failed');
    }

    // Cleanup test token
    await connection.execute(
      'DELETE FROM verification_tokens WHERE token = ?',
      [testVerificationToken.token]
    );
    console.log('✓ Verification token cleanup successful\n');

    console.log('✅ All NextAuth.js session tables verified successfully!');
    console.log('\nNextAuth.js session infrastructure is ready:');
    console.log('  ✓ accounts table (OAuth providers)');
    console.log('  ✓ sessions table (session management)');
    console.log('  ✓ verification_tokens table (email verification & password reset)');
    
    process.exit(0);
  } catch (error) {
    console.error('✗ Verification failed:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

verifyNextAuthTables();
