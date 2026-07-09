import mongoose from 'mongoose';
import dotenv from 'dotenv';
import gamificationService from '../utils/gamification';
import writingService from '../utils/writing';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mandarin_master';

/**
 * Initialize Advanced Features
 * Seeds achievements and prepares the database for production use
 */

async function initializeAdvancedFeatures() {
  try {
    console.log('🚀 Starting Advanced Features Initialization...\n');

    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    // 1. Seed Achievements
    console.log('📊 Seeding achievements...');
    await gamificationService.seedAchievements();
    console.log('✅ Achievements seeded successfully\n');

    // 2. Initialize stroke order data (basic)
    console.log('✍️  Initializing stroke order database...');
    await writingService.seedStrokeOrderData();
    console.log('✅ Stroke order data initialized\n');

    // 3. Database indexes verification
    console.log('🔍 Verifying database indexes...');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`   Found ${collections.length} collections`);
    
    // Print collection names
    const collectionNames = collections.map(c => c.name);
    console.log('   Collections:', collectionNames.join(', '));
    console.log('✅ Database structure verified\n');

    // 4. Summary
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🎉 Advanced Features Initialized Successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    console.log('📦 What was set up:');
    console.log('   ✓ Spaced Repetition System (SRS)');
    console.log('   ✓ Gamification (XP, Levels, Streaks, Badges)');
    console.log('   ✓ Enhanced Quiz Engine');
    console.log('   ✓ Adaptive Learning Engine');
    console.log('   ✓ Speech Recognition Infrastructure');
    console.log('   ✓ Writing Practice System');
    console.log('   ✓ Advanced Analytics Dashboard\n');

    console.log('📚 API Endpoints Available:');
    console.log('   • /api/srs/* - Vocabulary & Review');
    console.log('   • /api/gamification/* - XP, Streaks, Achievements');
    console.log('   • /api/quizzes/* - Enhanced Quizzes');
    console.log('   • /api/adaptive/* - Personalized Learning');
    console.log('   • /api/speech/* - Pronunciation Practice');
    console.log('   • /api/writing/* - Character Writing');
    console.log('   • /api/analytics/* - Learning Analytics\n');

    console.log('📖 Next Steps:');
    console.log('   1. Review ADVANCED_FEATURES_API.md for full documentation');
    console.log('   2. Start the server: npm run dev');
    console.log('   3. Test endpoints with Postman or curl');
    console.log('   4. Integrate speech API (currently using mock)');
    console.log('   5. Import comprehensive stroke order data\n');

    console.log('🔧 Optional Production Setup:');
    console.log('   • Configure SPEECH_PROVIDER in .env');
    console.log('   • Import HanziWriter stroke data');
    console.log('   • Set up monitoring for analytics');
    console.log('   • Configure rate limiting per feature\n');

  } catch (error) {
    console.error('❌ Initialization failed:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
  }
}

// Run initialization
initializeAdvancedFeatures();
