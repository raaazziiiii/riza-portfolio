export default function MarkedO({ text }) {
  return text.split(/(O)/g).map((part, index) =>
    part === 'O' ? <span key={index} className="portfolio-marked-o">O</span> : part
  );
}
