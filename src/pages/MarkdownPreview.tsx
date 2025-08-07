import '../styles/MarkdownPreviewStyle.css';
import { useState } from 'react';
import { marked } from 'marked';

function MarkdownPreview() {
  const markdownInicial = `
  <h1>Holaaa</h1>
  <h2>Hi</h2>
`;

  const [texto, setTexto] = useState(markdownInicial);

  const actualizarTexto = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTexto(e.target.value);
  };

  return (
    <div id="main-container">
      <div id="left">
        <h1 className="title">Editor</h1>
        <textarea
          id="editor"
          className="text-area"
          value={texto}
          onChange={actualizarTexto}
        />
      </div>
      <div id="right">
        <h1 className="title">Vista previa</h1>
        <div
          id="preview"
          dangerouslySetInnerHTML={{
            __html: marked(texto, { breaks: true }),
          }}
        />
      </div>
    </div>
  );
}

export default MarkdownPreview;
