import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import solc from 'solc';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');

const contractPath = path.join(
  projectRoot,
  'contracts',
  'JFCCoin.sol'
);

const artifactDirectory = path.join(projectRoot, 'artifacts');

const sourceName = 'contracts/JFCCoin.sol';

if (!fs.existsSync(contractPath)) {
  throw new Error(`Contract not found: ${contractPath}`);
}

function findImports(importPath) {
  const nodeModulesRoot = path.resolve(projectRoot, 'node_modules');
  const resolvedPath = path.resolve(nodeModulesRoot, importPath);

  if (!resolvedPath.startsWith(nodeModulesRoot + path.sep)) {
    return { error: 'Import path is outside node_modules.' };
  }

  if (!fs.existsSync(resolvedPath)) {
    return { error: `Import not found: ${importPath}` };
  }

  return {
    contents: fs.readFileSync(resolvedPath, 'utf8')
  };
}

const input = {
  language: 'Solidity',
  sources: {
    [sourceName]: {
      content: fs.readFileSync(contractPath, 'utf8')
    }
  },
  settings: {
    optimizer: {
      enabled: true,
      runs: 200
    },
    outputSelection: {
      '*': {
        '*': [
          'abi',
          'metadata',
          'evm.bytecode.object',
          'evm.deployedBytecode.object'
        ]
      }
    }
  }
};

console.log('INFINATE CRYPTO LTD');
console.log('JFC COIN COMPILATION');
console.log('----------------------------');
console.log(`Compiler: ${solc.version()}`);

const output = JSON.parse(
  solc.compile(JSON.stringify(input), { import: findImports })
);

for (const diagnostic of output.errors ?? []) {
  if (diagnostic.severity === 'warning') {
    console.warn('SOLIDITY WARNING:', diagnostic.formattedMessage);
  }
}

const errors = (output.errors ?? []).filter(
  diagnostic => diagnostic.severity === 'error'
);

if (errors.length > 0) {
  for (const error of errors) {
    console.error(error.formattedMessage);
  }

  process.exitCode = 1;
} else {
  const contract = output.contracts?.[sourceName]?.JFCCoin;

  if (!contract) {
    throw new Error('JFCCoin compilation artifact was not generated.');
  }

  fs.mkdirSync(artifactDirectory, { recursive: true });

  const artifact = {
    contractName: 'JFCCoin',
    sourceName,
    compilerVersion: solc.version(),
    abi: contract.abi,
    bytecode: `0x${contract.evm.bytecode.object}`,
    deployedBytecode: `0x${contract.evm.deployedBytecode.object}`,
    metadata: contract.metadata
  };

  const artifactPath = path.join(
    artifactDirectory,
    'JFCCoin.json'
  );

  fs.writeFileSync(
    artifactPath,
    JSON.stringify(artifact, null, 2),
    'utf8'
  );

  console.log('Compilation successful.');
  console.log(`Contract: ${artifact.contractName}`);
  console.log(`Artifact: ${artifactPath}`);
  console.log('Deployment: NOT PERFORMED');
}
