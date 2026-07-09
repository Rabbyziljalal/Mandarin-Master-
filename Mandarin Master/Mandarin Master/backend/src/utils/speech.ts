import SpeechEvaluation, { ISpeechEvaluation } from '../models/speechEvaluation.model';
import gamificationService from './gamification';
import { uploadFile } from './s3';
import mongoose from 'mongoose';

/**
 * Speech Recognition Service
 * Handles pronunciation evaluation and scoring
 * 
 * Currently uses mock evaluation - ready for integration with:
 * - DeepSeek Speech API
 * - Google Cloud Speech-to-Text
 * - Azure Speech Services
 * - Web Speech API (client-side)
 */

export interface SpeechSubmission {
  text: string; // Expected Chinese text
  pinyin: string;
  audioFile: Express.Multer.File | Buffer;
  duration: number; // seconds
  lessonId?: string;
  hskLevel?: number;
}

export interface SpeechResult {
  evaluation: ISpeechEvaluation;
  feedback: string;
  improvedPronunciation: boolean;
  xpEarned: number;
}

class SpeechService {
  /**
   * Evaluate pronunciation from audio
   */
  async evaluateSpeech(
    userId: string,
    submission: SpeechSubmission
  ): Promise<SpeechResult> {
    const userIdObj = new mongoose.Types.ObjectId(userId);

    // Upload audio file
    const audioUrl = await this.uploadAudio(userId, submission.audioFile);

    // Evaluate pronunciation (currently mock - integrate real service here)
    const scores = await this.evaluatePronunciation(
      submission.text,
      submission.pinyin,
      audioUrl,
      submission.duration
    );

    // Create evaluation record
    const evaluation = await SpeechEvaluation.create({
      userId: userIdObj,
      text: submission.text,
      pinyin: submission.pinyin,
      audioUrl,
      overallScore: scores.overallScore,
      accuracyScore: scores.accuracyScore,
      fluencyScore: scores.fluencyScore,
      completenessScore: scores.completenessScore,
      toneScore: scores.toneScore,
      wordScores: scores.wordScores,
      evaluationProvider: 'mock', // Change when real API integrated
      duration: submission.duration,
      lessonId: submission.lessonId ? new mongoose.Types.ObjectId(submission.lessonId) : undefined,
      hskLevel: submission.hskLevel
    });

    // Check for improvement
    const improvedPronunciation = await this.checkImprovement(
      userId,
      submission.text,
      scores.overallScore
    );

    // Award XP based on performance
    const xpAmount = gamificationService.getXPForActivity('speech', scores.overallScore);
    await gamificationService.awardXP(userId, xpAmount, 'speech');

    // Generate feedback
    const feedback = this.generateFeedback(scores);

    return {
      evaluation,
      feedback,
      improvedPronunciation,
      xpEarned: xpAmount
    };
  }

  /**
   * Get user's pronunciation progress
   */
  async getPronunciationProgress(userId: string): Promise<{
    totalAttempts: number;
    averageScore: number;
    averageAccuracy: number;
    averageToneScore: number;
    improvement: number; // Percentage
    recentScores: number[];
    strongWords: string[];
    weakWords: string[];
  }> {
    const evaluations = await SpeechEvaluation.find({
      userId: new mongoose.Types.ObjectId(userId)
    }).sort({ evaluatedAt: -1 }).limit(50);

    if (evaluations.length === 0) {
      return {
        totalAttempts: 0,
        averageScore: 0,
        averageAccuracy: 0,
        averageToneScore: 0,
        improvement: 0,
        recentScores: [],
        strongWords: [],
        weakWords: []
      };
    }

    const avgScore = evaluations.reduce((sum, e) => sum + e.overallScore, 0) / evaluations.length;
    const avgAccuracy = evaluations.reduce((sum, e) => sum + e.accuracyScore, 0) / evaluations.length;
    const avgTone = evaluations.reduce(
      (sum, e) => sum + (e.toneScore || 0), 0
    ) / evaluations.length;

    // Calculate improvement (compare first 10 vs last 10)
    const recent = evaluations.slice(0, 10);
    const older = evaluations.slice(-10);
    const recentAvg = recent.reduce((sum, e) => sum + e.overallScore, 0) / recent.length;
    const olderAvg = older.reduce((sum, e) => sum + e.overallScore, 0) / older.length;
    const improvement = olderAvg > 0 ? ((recentAvg - olderAvg) / olderAvg) * 100 : 0;

    // Aggregate word performance
    const wordPerformance: Record<string, { total: number; count: number }> = {};
    
    evaluations.forEach(e => {
      e.wordScores?.forEach(ws => {
        if (!wordPerformance[ws.word]) {
          wordPerformance[ws.word] = { total: 0, count: 0 };
        }
        wordPerformance[ws.word].total += ws.score;
        wordPerformance[ws.word].count++;
      });
    });

    const wordAverages = Object.entries(wordPerformance).map(([word, data]) => ({
      word,
      average: data.total / data.count
    }));

    const strong = wordAverages
      .filter(w => w.average >= 80)
      .sort((a, b) => b.average - a.average)
      .slice(0, 5)
      .map(w => w.word);

    const weak = wordAverages
      .filter(w => w.average < 60)
      .sort((a, b) => a.average - b.average)
      .slice(0, 5)
      .map(w => w.word);

    return {
      totalAttempts: evaluations.length,
      averageScore: Math.round(avgScore * 100) / 100,
      averageAccuracy: Math.round(avgAccuracy * 100) / 100,
      averageToneScore: Math.round(avgTone * 100) / 100,
      improvement: Math.round(improvement * 100) / 100,
      recentScores: recent.map(e => e.overallScore),
      strongWords: strong,
      weakWords: weak
    };
  }

  /**
   * Get pronunciation feedback for specific word/phrase
   */
  async getWordPronunciationHistory(
    userId: string,
    text: string
  ): Promise<ISpeechEvaluation[]> {
    return await SpeechEvaluation.find({
      userId: new mongoose.Types.ObjectId(userId),
      text
    }).sort({ evaluatedAt: -1 }).limit(10);
  }

  /**
   * Private helper methods
   */

  private async uploadAudio(
    userId: string,
    audioFile: Express.Multer.File | Buffer
  ): Promise<string> {
    // If it's already a Multer file, use it directly
    if (!Buffer.isBuffer(audioFile)) {
      return await uploadFile(audioFile, 'speech');
    }
    
    // If it's a buffer, create a mock Multer file object
    const mockFile: Express.Multer.File = {
      buffer: audioFile,
      originalname: `${Date.now()}.webm`,
      mimetype: 'audio/webm',
      fieldname: 'audio',
      encoding: '7bit',
      size: audioFile.length,
      stream: null as any,
      destination: '',
      filename: '',
      path: ''
    };
    
    const url = await uploadFile(mockFile, 'speech');
    return url;
  }

  /**
   * Evaluate pronunciation (MOCK - integrate real API here)
   * 
   * Integration points:
   * - DeepSeek: POST to their speech evaluation endpoint
   * - Google: Use @google-cloud/speech client
   * - Azure: Use Azure Speech SDK
   */
  private async evaluatePronunciation(
    text: string,
    pinyin: string,
    audioUrl: string,
    duration: number
  ): Promise<{
    overallScore: number;
    accuracyScore: number;
    fluencyScore: number;
    completenessScore: number;
    toneScore?: number;
    wordScores?: Array<{ word: string; score: number; feedback: string }>;
  }> {
    // TODO: Replace with actual API call
    // Example for DeepSeek (pseudocode):
    /*
    const response = await fetch('https://api.deepseek.com/v1/speech/evaluate', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        audio_url: audioUrl,
        reference_text: text,
        reference_pinyin: pinyin,
        language: 'zh-CN'
      })
    });
    
    const data = await response.json();
    return data.evaluation;
    */

    // MOCK evaluation (for development)
    console.log(`[MOCK] Evaluating speech for: "${text}"`);
    
    const words = text.split('');
    const wordScores = words.map(word => ({
      word,
      score: Math.floor(Math.random() * 30) + 70, // 70-100
      feedback: Math.random() > 0.7 ? 'Good tone!' : 'Practice more'
    }));

    const accuracyScore = Math.floor(Math.random() * 20) + 75; // 75-95
    const fluencyScore = Math.floor(Math.random() * 15) + 80; // 80-95
    const completenessScore = duration > 0 ? 95 : 85;
    const toneScore = Math.floor(Math.random() * 25) + 70; // 70-95

    const overallScore = Math.round(
      (accuracyScore * 0.4 + fluencyScore * 0.3 + completenessScore * 0.2 + toneScore * 0.1)
    );

    return {
      overallScore,
      accuracyScore,
      fluencyScore,
      completenessScore,
      toneScore,
      wordScores
    };
  }

  private async checkImprovement(
    userId: string,
    text: string,
    currentScore: number
  ): Promise<boolean> {
    const previous = await SpeechEvaluation.findOne({
      userId: new mongoose.Types.ObjectId(userId),
      text
    }).sort({ evaluatedAt: -1 }).skip(1); // Get second most recent

    if (!previous) return false;

    return currentScore > previous.overallScore;
  }

  private generateFeedback(scores: {
    overallScore: number;
    accuracyScore: number;
    fluencyScore: number;
    toneScore?: number;
  }): string {
    const parts: string[] = [];

    if (scores.overallScore >= 90) {
      parts.push('Excellent pronunciation! 🌟');
    } else if (scores.overallScore >= 80) {
      parts.push('Great job! Keep practicing. 👏');
    } else if (scores.overallScore >= 70) {
      parts.push('Good effort! Focus on the areas below. 📚');
    } else {
      parts.push('Keep practicing! You\'ll improve with time. 💪');
    }

    if (scores.accuracyScore < 75) {
      parts.push('Work on pronunciation accuracy.');
    }

    if (scores.fluencyScore < 75) {
      parts.push('Try to speak more smoothly and naturally.');
    }

    if (scores.toneScore && scores.toneScore < 70) {
      parts.push('Pay special attention to the tones - they\'re crucial in Chinese!');
    }

    return parts.join(' ');
  }
}

export default new SpeechService();
