export const semanticChunker = (code, extension = "") => {
  const lines = code.split('\n');
  const chunks = [];
  
  let currentChunk = null;
  let braceCount = 0;
  let baseIndent = 0;
  
  // Helpers
  const ext = extension.toLowerCase().replace('.', '');
  const isPython = ext === 'py';
  
  // Basic regex for class/function declarations
  const classRegex = /^\s*(export\s+|public\s+|private\s+|protected\s+|abstract\s+)?(class|interface|struct)\s+([a-zA-Z0-9_]+)/;
  const funcRegex = /^\s*(export\s+|public\s+|private\s+|protected\s+|static\s+|async\s+)?(function\s+([a-zA-Z0-9_]+)|def\s+([a-zA-Z0-9_]+)|([a-zA-Z0-9_]+)\s*\([^)]*\)\s*=>|([a-zA-Z0-9_<>\[\]]+\s+)([a-zA-Z0-9_]+)\s*\([^)]*\)\s*\{)/;

  let globalContent = [];

  const finalizeChunk = () => {
    if (currentChunk) {
      chunks.push(currentChunk);
      currentChunk = null;
      braceCount = 0;
      baseIndent = 0;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // If we're inside a chunk, process it based on language rules
    if (currentChunk) {
      currentChunk.content += line + '\n';
      
      if (!isPython) {
        // C-style bracket tracking
        braceCount += (line.match(/\{/g) || []).length;
        braceCount -= (line.match(/\}/g) || []).length;
        
        if (braceCount <= 0 && currentChunk.content.includes('{')) {
          finalizeChunk();
        }
      } else {
        // Python indentation tracking
        if (trimmed !== '') {
          const indent = line.search(/\S|$/);
          if (indent <= baseIndent) {
            // Un-indented line means chunk is over.
            // Wait, we appended it already! We need to remove it and put it in global,
            // or finalize first.
            currentChunk.content = currentChunk.content.slice(0, -(line.length + 1)); // remove line
            finalizeChunk();
            // Re-process this line below
            i--; 
            continue;
          }
        }
      }
      continue;
    }

    // Check if line starts a new chunk
    const classMatch = line.match(classRegex);
    const funcMatch = line.match(funcRegex);

    if (classMatch || funcMatch) {
      // Flush global content if any
      if (globalContent.length > 0) {
        const content = globalContent.join('\n').trim();
        if (content) {
          chunks.push({ type: 'Global', name: 'Setup/Imports', content });
        }
        globalContent = [];
      }

      let type = classMatch ? 'Class' : 'Function';
      let name = classMatch ? classMatch[3] : (funcMatch[3] || funcMatch[4] || funcMatch[5] || funcMatch[7] || 'Anonymous');

      currentChunk = {
        type,
        name,
        content: line + '\n'
      };

      if (!isPython) {
        braceCount = (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
      } else {
        baseIndent = line.search(/\S|$/);
      }
    } else {
      globalContent.push(line);
    }
  }

  // Flush remaining
  finalizeChunk();
  if (globalContent.length > 0) {
    const content = globalContent.join('\n').trim();
    if (content) {
      chunks.push({ type: 'Global', name: 'Variables/Script', content });
    }
  }

  return chunks;
};
