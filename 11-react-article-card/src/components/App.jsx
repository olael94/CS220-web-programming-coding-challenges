import ArticleCard from './ArticleCard/ArticleCard.jsx';

const articles = [
  {
    date: 'Nov 15, 2021',
    title: 'Everything you need to know about React',
    content:
      'The ability to build stuff in React is one of the hottest skills to have today in software engineering. There is a lot of demand for React developers among startups as well as MNCs.',
    link: 'https://medium.com/the-research-nest/everything-you-need-to-know-about-react-ab24da4275ea',
  },
  {
    date: 'Sep 2, 2020',
    title: 'The Missing Introduction to React',
    content:
      'React is the world’s most popular JavaScript framework, but it’s not cool because it’s popular. It’s popular because it’s cool. Most React introductions jump right into showing you examples of how to use React, and skip the “why”.',
    link: 'https://medium.com/javascript-scene/the-missing-introduction-to-react-62837cb2fd76',
  },
];

function App() {
  return (
    <div className={'articles'}>
      {articles.map((article, index) => (
        <ArticleCard
          key={index}
          date={article.date}
          title={article.title}
          content={article.content}
          link={article.link}
        />
      ))}
    </div>
  );
}

export default App;
