import './App.css';
import {format} from 'date-fns';

function App() {
//gett the current time
let currentTime = new Date();

return(
  //formatting said time however I want
  <div className='zeClock'>
    <p id='dateAndTime'>{format(currentTime, 'yyyy-MM-dd h:mm a')}</p>
  </div>
)

}

export default App
