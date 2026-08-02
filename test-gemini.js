import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;

console.log('API Key format check:');
console.log('Key starts with:', apiKey?.substring(0, 10));
console.log('Key length:', apiKey?.length);

async function testGeminiAPI() {
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    console.log('\nTesting Gemini API...');
    const result = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [{ text: 'Return a simple JSON: {"status": "success", "message": "API working"}' }],
        },
      ],
    });

    const response = await result.response;
    const text = response.text();

    console.log('\nRaw response:', text);
    console.log('\nAPI Test: SUCCESS ✓');

  } catch (error) {
    console.error('\nAPI Test: FAILED ✗');
    console.error('Error:', error.message);
    console.error('Status:', error.status);
  }
}

testGeminiAPI();
