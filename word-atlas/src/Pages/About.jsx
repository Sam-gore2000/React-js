
import './Main.css'
import { useLoaderData } from 'react-router-dom';
function About() {
  const movie=useLoaderData();
 
  

  return (
    <div className="container">
      <div className="row" style={{margin:'15px '}}>
        {movie.map((value) => (
          <div className="col-3 box" key={value.id}>
            <p><span>Title:</span> {value.title}</p>
            <p><span>Description:</span> {value.body}</p>
            <button className='btn btn-info'>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About

