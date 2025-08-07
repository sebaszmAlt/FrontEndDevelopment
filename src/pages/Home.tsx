import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleClick = (link: string) => {
    navigate(`/${link}`);
  };

  return (
    <div>
        <button onClick={()=>handleClick('randomquotes')}>Random Quotes</button>
        <button onClick={()=>handleClick('markdownpreview')}>Markdown Preview</button>
        <button onClick={()=>handleClick('drummachine')}>Drum Machine</button>
        <button onClick={()=>handleClick('calculator')}>Calculator</button>
        <button onClick={()=>handleClick('clock25')}>Clock25</button>
    </div>
  )
};

export default Home;
