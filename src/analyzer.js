import fs from 'fs';
import pdf from 'pdf-parse';
import OpenAI from 'openai';

export async function analyzeContract(pdfPath, apiKey) {
  if (!fs.existsSync(pdfPath)) {
    throw new Error(`couldnt find the file bro: ${pdfPath}`);
  }

  const dataBuffer = fs.readFileSync(pdfPath);
  let pdfText = '';
  
  try {
    const data = await pdf(dataBuffer);
    pdfText = data.text;
  } catch (err) {
    throw new Error(`failed to parse the PDF. is it corrupted? error: ${err.message}`);
  }

  if (pdfText.trim().length < 50) {
    throw new Error('this pdf looks empty or its just images instead of text.');
  }

  const openai = new OpenAI({ apiKey });

  const prompt = `
    you are sponsor-shield, an aggressive advocate for online creators and influencers.
    i'm giving you the raw text of a brand sponsorship contract.
    
    analyze this contract and look for predatory clauses. specifically highlight:
    1. Perpetual or unreasonable likeness/usage rights (they want to use the creator's face forever).
    2. Exclusivity traps (they lock the creator out of working with competitors for way too long).
    3. Terrible payment terms (e.g. Net-60 or Net-90 instead of Net-30).
    4. Hidden deliverables (sneaking in extra posts or revisions).
    
    output your findings in a highly informal, aggressive tone warning the creator. 
    use bullet points. if the contract is clean, just say it looks surprisingly okay.
    do not use formal corporate language.
    
    CONTRACT TEXT:
    ${pdfText.substring(0, 30000)} // truncating to save tokens, usually the bad stuff is up front
  `;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompt }]
  });

  return response.choices[0].message.content;
}
