import './ArticleCard.css';
import PropTypes from 'prop-types';

const ArticleCard = () => {
  return (
    <article data-testid={'articleCard'} className="article-card">
      <div className="article-card-header">
        <time data-testid={'articleCardDate'}>{/* code me */}</time>
        <h2 data-testid={'articleCardTitle'}>{/* code me */}</h2>
      </div>
      <p data-testid={'articleCardContent'}>{/* code me */}</p>
      <a data-testid={'articleCardLink'}>Read article</a>
    </article>
  );
};

ArticleCard.propTypes = {
  /* code me */
};

ArticleCard.defaultProps = {
  /* code me */
};

export default ArticleCard;
