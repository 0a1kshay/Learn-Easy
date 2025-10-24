/**
 * Code Parser - Analyzes code and extracts elements for animation
 * Detects: variables, loops, functions, print statements, etc.
 */

export const parseCode = (code, language) => {
  const elements = {
    variables: [],
    loops: [],
    functions: [],
    prints: [],
    conditionals: [],
  };

  if (!code || !code.trim()) return elements;

  const lines = code.split('\n');

  console.log('Parsing code:', { code, language, totalLines: lines.length });

  if (language === 'python') {
    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      
      // Detect variables (simple assignment)
      const varMatch = trimmedLine.match(/^(\w+)\s*=\s*(.+)/);
      if (varMatch && !trimmedLine.startsWith('def ') && !trimmedLine.startsWith('class ')) {
        elements.variables.push({
          name: varMatch[1],
          value: varMatch[2],
          line: index + 1,
          type: 'variable'
        });
      }

      // Detect loops (for, while)
      if (trimmedLine.startsWith('for ') || trimmedLine.startsWith('while ')) {
        const loopMatch = trimmedLine.match(/^(for|while)\s+(.+?):/);
        if (loopMatch) {
          elements.loops.push({
            type: loopMatch[1],
            condition: loopMatch[2],
            line: index + 1
          });
        }
      }

      // Detect functions
      if (trimmedLine.startsWith('def ')) {
        const funcMatch = trimmedLine.match(/^def\s+(\w+)\s*\((.*?)\)/);
        if (funcMatch) {
          elements.functions.push({
            name: funcMatch[1],
            params: funcMatch[2],
            line: index + 1
          });
        }
      }

      // Detect print statements
      if (trimmedLine.includes('print(')) {
        const printMatch = trimmedLine.match(/print\((.*?)\)/);
        if (printMatch) {
          console.log('Found print statement:', trimmedLine, 'Content:', printMatch[1]);
          elements.prints.push({
            content: printMatch[1],
            line: index + 1
          });
        }
      }

      // Detect conditionals
      if (trimmedLine.startsWith('if ') || trimmedLine.startsWith('elif ') || trimmedLine.startsWith('else:')) {
        elements.conditionals.push({
          type: trimmedLine.split(' ')[0].replace(':', ''),
          line: index + 1
        });
      }
    });
  } else if (language === 'javascript') {
    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      
      // Detect variables (let, const, var)
      const varMatch = trimmedLine.match(/^(let|const|var)\s+(\w+)\s*=\s*(.+?);?$/);
      if (varMatch) {
        elements.variables.push({
          name: varMatch[2],
          value: varMatch[3].replace(/;$/, ''),
          line: index + 1,
          type: 'variable'
        });
      }

      // Detect loops
      if (trimmedLine.startsWith('for (') || trimmedLine.startsWith('while (')) {
        elements.loops.push({
          type: trimmedLine.startsWith('for') ? 'for' : 'while',
          line: index + 1
        });
      }

      // Detect functions
      if (trimmedLine.includes('function ') || trimmedLine.match(/^\w+\s*=\s*\(.*?\)\s*=>/)) {
        const funcMatch = trimmedLine.match(/function\s+(\w+)|(\w+)\s*=\s*\(/);
        if (funcMatch) {
          elements.functions.push({
            name: funcMatch[1] || funcMatch[2],
            line: index + 1
          });
        }
      }

      // Detect console.log
      if (trimmedLine.includes('console.log(')) {
        const printMatch = trimmedLine.match(/console\.log\((.*?)\)/);
        if (printMatch) {
          elements.prints.push({
            content: printMatch[1],
            line: index + 1
          });
        }
      }

      // Detect conditionals
      if (trimmedLine.startsWith('if (') || trimmedLine.startsWith('else if (') || trimmedLine.startsWith('else')) {
        elements.conditionals.push({
          type: trimmedLine.split(' ')[0],
          line: index + 1
        });
      }
    });
  } else if (language === 'java' || language === 'cpp' || language === 'c') {
    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      
      // Detect variables (basic types)
      const varMatch = trimmedLine.match(/^(int|float|double|String|bool|char|long)\s+(\w+)\s*=\s*(.+?);/);
      if (varMatch) {
        elements.variables.push({
          name: varMatch[2],
          value: varMatch[3],
          line: index + 1,
          type: 'variable'
        });
      }

      // Detect loops
      if (trimmedLine.startsWith('for (') || trimmedLine.startsWith('while (')) {
        elements.loops.push({
          type: trimmedLine.startsWith('for') ? 'for' : 'while',
          line: index + 1
        });
      }

      // Detect print statements (System.out.println, printf, cout)
      if (trimmedLine.includes('System.out.println') || trimmedLine.includes('printf') || trimmedLine.includes('cout <<')) {
        elements.prints.push({
          content: 'output',
          line: index + 1
        });
      }
    });
  }

  console.log('Parsed elements:', elements);
  return elements;
};

// Calculate animation sequence based on code elements
export const generateAnimationSequence = (codeElements) => {
  const sequence = [];
  let delay = 0;

  // Variables appear first (glowing spheres) - SLOWER for learning
  codeElements.variables.forEach((variable, index) => {
    sequence.push({
      type: 'variable',
      data: variable,
      delay: delay,
      duration: 2000, // Increased from 1000ms
      position: [index * 2 - 4, 2, 0]
    });
    delay += 800; // Increased from 300ms
  });

  // Loops create circular paths - SLOWER
  codeElements.loops.forEach((loop, index) => {
    sequence.push({
      type: 'loop',
      data: loop,
      delay: delay,
      duration: 3000, // Increased from 2000ms
      position: [0, 1, index * 2 - 2]
    });
    delay += 1200; // Increased from 500ms
  });

  // Functions create portals - SLOWER
  codeElements.functions.forEach((func, index) => {
    sequence.push({
      type: 'function',
      data: func,
      delay: delay,
      duration: 2500, // Increased from 1500ms
      position: [index * 3 - 3, 1.5, 2]
    });
    delay += 1000; // Increased from 400ms
  });

  // Print statements show floating text - SLOWER with more time
  codeElements.prints.forEach((print, index) => {
    sequence.push({
      type: 'print',
      data: print,
      delay: delay,
      duration: 3000, // Increased from 2000ms
      position: [3.5, 0.5, -1] // Moved to right side
    });
    delay += 1500; // Increased from 600ms
  });

  return sequence;
};
