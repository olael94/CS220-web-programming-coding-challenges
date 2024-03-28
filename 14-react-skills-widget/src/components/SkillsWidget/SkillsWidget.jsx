import './SkillsWidget.css';
import PropTypes from 'prop-types';

const SkillsWidget = ({ title, content, skills }) => {
  return (
    //Write your code here
    <section data-testid="skillsWidget" className="skills-widget">
      <h2 data-testid="skillsWidgetTitle">{title}</h2>
      <p data-testid="skillsWidgetContent">{content}</p>
      <ul>
        {/* Skill 0 */}
        <li data-testid="skillsWidgetItem0" className="skills-item">
          <div className="skills-item">
            <img data-testid="skillsWidgetItemLogo0" src={skills?.[0]?.icon} alt={`${skills?.[0]?.name} Icon`} />
            <div className="skills-item-content">
              <h3 data-testid="skillsWidgetItemName0">{skills?.[0]?.name}</h3>
              <div className="skills-item-proficiency">
                {/* The progress is indicated by the style={{ width: `${skills[0].proficiency}%` }} */}
                <div
                  data-testid="skillsWidgetItemProficiency0"
                  className="proficiency-bar"
                  style={{ width: `${skills?.[0]?.proficiency}%` }} //Dynamic proficiency width using inline style
                ></div>
              </div>
            </div>
          </div>
        </li>
        {/* Skill 1 */}
        <li data-testid="skillsWidgetItem1" className="skills-item">
          <div className="skills-item">
            <img data-testid="skillsWidgetItemLogo1" src={skills?.[1]?.icon} alt={`${skills?.[1]?.name} Icon`} />
            <div className="skills-item-content">
              <h3 data-testid="skillsWidgetItemName1">{skills?.[1]?.name}</h3>
              <div className="skills-item-proficiency">
                {/* The progress is indicated by the style={{ width: `${skills[1].proficiency}%` }} */}
                <div
                  data-testid="skillsWidgetItemProficiency1"
                  className="proficiency-bar"
                  style={{ width: `${skills?.[1]?.proficiency}%` }} // Dynamic proficiency width using inline style
                ></div>
              </div>
            </div>
          </div>
        </li>
        {/* Skill 2 */}
        <li data-testid="skillsWidgetItem2" className="skills-item">
          <div className="skills-item">
            <img data-testid="skillsWidgetItemLogo2" src={skills?.[2]?.icon} alt={`${skills?.[2]?.name} Icon`} />
            <div className="skills-item-content">
              <h3 data-testid="skillsWidgetItemName2">{skills?.[2]?.name}</h3>
              <div className="skills-item-proficiency">
                {/* The progress is indicated by the style={{ width: `${skills[2].proficiency}%` }} */}
                <div
                  data-testid="skillsWidgetItemProficiency2"
                  className="proficiency-bar"
                  style={{ width: `${skills?.[2]?.proficiency}%` }} // Dynamic proficiency width using inline style
                ></div>
              </div>
            </div>
          </div>
        </li>
        {/* Additional skills go here */}
      </ul>
    </section>
  );
};

SkillsWidget.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  skills: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      proficiency: PropTypes.number.isRequired,
    })
  ).isRequired,
};

SkillsWidget.defaultProps = {
  skills: [],
};

export default SkillsWidget;
