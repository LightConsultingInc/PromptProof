import * as fs from 'fs';
import * as path from 'path';

/**
 * Reads the system prompt file from an example-prompts app directory
 * @param appName The name of the app directory (e.g. "app-A")
 * @returns The contents of the system.txt file
 */
export const readSystemPrompt = (appName: string): string => {
  const filePath = path.join(
    process.cwd(),
    'example-prompts',
    appName,
    'system.txt'
  );

  if (!fs.existsSync(filePath)) {
    throw new Error(`System prompt not found for app: ${appName}`);
  }

  return fs.readFileSync(filePath, 'utf-8');
};

/**
 * Reads the inputs JSON file from an example-prompts app directory
 * @param appName The name of the app directory (e.g. "app-A") 
 * @returns The parsed contents of the inputs.json file
 */
export const readInputsJson = (appName: string): Record<string, {}> => {
  const filePath = path.join(
    process.cwd(),
    'example-prompts',
    appName,
    'inputs.json'
  );

  if (!fs.existsSync(filePath)) {
    throw new Error(`Inputs file not found for app: ${appName}`);
  }

  const fileContents = fs.readFileSync(filePath, 'utf-8');
  console.log(`!!!!!!!!!!!!! \n File Contents from the JSON file: \n ${fileContents}`);
  return JSON.parse(fileContents);
};

/**
 * Checks if an example-prompts app directory exists
 * @param appName The name of the app directory to check
 * @returns boolean indicating if the directory exists
 */
export const doesAppExist = (appName: string): boolean => {
  const dirPath = path.join(process.cwd(), 'example-prompts', appName);
  return fs.existsSync(dirPath);
};

