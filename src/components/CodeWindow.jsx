const TOKEN =
  /\/\/.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\$[A-Za-z_]\w*|\b(?:public|function|return|try|catch|class|new|if|private|switch|case|default|throw|const)\b|\b(?:string|int|void|bool)\b|\b[A-Z][A-Za-z0-9_]*\b|<\/?[A-Za-z][\w.]*/g

function kindOf(text) {
  if (text.startsWith('//')) return 'c-cm'
  if (text.startsWith('"') || text.startsWith("'")) return 'c-str'
  if (text.startsWith('$')) return 'c-var'
  if (text.startsWith('<')) return 'c-fn'
  if (/^(string|int|void|bool)$/.test(text) || /^[A-Z]/.test(text)) return 'c-type'
  return 'c-kw'
}

function tokens(line) {
  const pieces = []
  let last = 0
  for (const match of line.matchAll(TOKEN)) {
    if (match.index > last) {
      pieces.push({ text: line.slice(last, match.index), kind: '' })
    }
    pieces.push({ text: match[0], kind: kindOf(match[0]) })
    last = match.index + match[0].length
  }
  if (last < line.length) pieces.push({ text: line.slice(last), kind: '' })
  return pieces
}

function CodeWindow({ file, source, large = false, live = false }) {
  const lines = source.replace(/\n$/, '').split('\n')

  return (
    <figure className={`code-window${large ? ' code-window-lg' : ''}`}>
      <figcaption>
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-file">{file}</span>
      </figcaption>
      <pre>
        <code>
          {lines.map((line, index) => (
            <span className="code-line" key={`${file}-${index}`}>
              <span className="ln">{index + 1}</span>
              {tokens(line).map((part, partIndex) =>
                part.kind ? (
                  <span className={part.kind} key={partIndex}>
                    {part.text}
                  </span>
                ) : (
                  <span key={partIndex}>{part.text}</span>
                ),
              )}
              {live && index === lines.length - 1 ? (
                <span className="caret" aria-hidden="true" />
              ) : null}
              {'\n'}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}

export default CodeWindow
