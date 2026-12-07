// Shows what Babel does to JSX: browsers cannot run JSX, so it is compiled to plain JavaScript.
// Run with: npm run babel:demo
import { transformSync } from '@babel/core';

const jsx = `
function TemplateCard({ template, isFavorite }) {
  return (
    <div className="template-card">
      <h3 className="card-title">{template.title}</h3>
      {isFavorite && <span>Saved</span>}
    </div>
  );
}
`;

const { code } = transformSync(jsx, {
  presets: [['@babel/preset-react', { runtime: 'automatic' }]],
  babelrc: false,
  configFile: false
});

console.log('JSX written by us:\n' + jsx);
console.log('JavaScript produced by Babel:\n\n' + code);
