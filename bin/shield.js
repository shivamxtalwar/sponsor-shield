#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import * as dotenv from 'dotenv';
import { analyzeContract } from '../src/analyzer.js';

dotenv.config();

program
  .name('sponsor-shield')
  .description('ai-powered defense against predatory brand contracts')
  .version('1.0.0');

program
  .command('scan <path>')
  .description('scan a pdf contract for bad clauses')
  .action(async (pdfPath) => {
    console.log(chalk.blue.bold('\n🛡️  sponsor-shield activating...\n'));

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.log(chalk.red('❌ bruh, you need an OPENAI_API_KEY in your .env file to run this.'));
      process.exit(1);
    }

    console.log(chalk.cyan(`scanning contract: ${pdfPath}`));
    console.log(chalk.gray('parsing pdf and complaining to the AI... (give it a sec)'));

    try {
      const result = await analyzeContract(pdfPath, apiKey);
      console.log(chalk.yellow('\n--- 🚨 AI VERDICT 🚨 ---\n'));
      console.log(chalk.white(result));
      console.log(chalk.blue('\n--- end of verdict ---\n'));
      console.log(chalk.green('good luck out there. don\'t let them scam you.'));
    } catch (err) {
      console.log(chalk.red(`\n❌ error: ${err.message}`));
    }
  });

program.parse();
