import { useEffect, useRef, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';


const copyTextToClipboard = async (text) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall back for browsers or contexts without clipboard permission.
    }
  }

  const fallbackInput = document.createElement('textarea');
  fallbackInput.value = text;
  fallbackInput.setAttribute('readonly', '');
  fallbackInput.style.position = 'fixed';
  fallbackInput.style.left = '-9999px';
  fallbackInput.style.opacity = '0';
  document.body.appendChild(fallbackInput);

  try {
    fallbackInput.select();
    fallbackInput.setSelectionRange(0, text.length);

    if (!document.execCommand('copy')) {
      throw new Error('Clipboard copy was unsuccessful.');
    }
  } finally {
    fallbackInput.remove();
  }
};

const TravelInfo = () => {
  const [airports, setAirports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedValue, setSelectedValue] = useState('recommended');
  const [hasSelected, setHasSelected] = useState(false);
  const [copyNotice, setCopyNotice] = useState('');
  const copyNoticeTimeout = useRef(null);

  useEffect(() => () => clearTimeout(copyNoticeTimeout.current), []);

  useEffect(() => {
    const loadAirports = async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}airports.json`);

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        setAirports(await response.json());
      } catch {
        setError('Airport information could not be loaded.');
      } finally {
        setIsLoading(false);
      }
    };

    loadAirports();
  }, []);

  const sortedAirports = [...airports].sort((first, second) => {
    if (selectedValue === 'distance') {
      return Number(first.milesAway) - Number(second.milesAway);
    }

    if (selectedValue === 'busiest') {
      return Number(second.numFlights) - Number(first.numFlights);
    }

    return Number(first.preferredOrder) - Number(second.preferredOrder);
  });


const handleChange = (event) => {
  setHasSelected(true);
  setSelectedValue(event.target.value);
};

const handleCopyAddress = async () => {
  const address = '1875 Mulholland St., Nauvoo, IL 62354';

  try {
    await copyTextToClipboard(address);
    setCopyNotice('Copied to Clipboard');
  } catch {
    setCopyNotice('Unable to copy address. Please copy it manually.');
  }

  clearTimeout(copyNoticeTimeout.current);
  copyNoticeTimeout.current = setTimeout(() => setCopyNotice(''), 2500);
};



  return (
    <div>

      <Navbar></Navbar>

      <h1>Travel Information</h1>

      <h2 style={{marginTop: "60px", marginBottom: "20px", fontSize: "35px"}}>Hotel Rooms</h2>
      <p>If you need a place to stay the night of February 26th and/or 27th, The Inn at Old Nauvoo (<button type="button" className="copy-address-link" onClick={handleCopyAddress}>1875 Mulholland St., Nauvoo, IL 62354</button>) is your best option. There are many sizes of rooms and plenty of them available. You may book a room here: <a target="_blank" rel="noopener" href="https://innatoldnauvoo.booking.site/" >innatoldnauvoo.booking.site</a></p>
      <p>You may also call them at <a href="tel:+12174536527">1-217-453-6527</a> and reference the McGinty-Davies wedding, but the website may still give the cheaper rate. </p>
{/* <a href="tel:+12174536527">1-217-453-6527</a> */}
      {copyNotice && (
        <div
          className={`clipboard-toast${copyNotice === 'Copied to Clipboard' ? '' : ' clipboard-toast-error'}`}
          role={copyNotice === 'Copied to Clipboard' ? 'status' : 'alert'}
        >
          {copyNotice}
        </div>
      )}


<h2 style={{marginTop: "60px", marginBottom: "20px", fontSize: "35px"}}>Notes for Drivers</h2>
      <p>If you cross the Mississippi River at Fort Madison, there is a $2.50 cashless toll to cross the bridge from either direction. This can be avoided by driving through Keokuk or Burlington instead. </p>
      <p>Winters in the Midwest can be unpredictable. We are hoping for nice weather, but if isn't, please be safe. If any changes to our schedule are made due to weather, we will post an update on this website. </p>

      <h2 style={{marginTop: "60px", fontSize: "35px"}}>Closest Airports</h2>

      <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end'}}>
        <select className="travel-sort" value={selectedValue} onChange={handleChange}>
          <option value="recommended">{hasSelected ? 'Recommended' : 'Sort By'}</option>
          <option value="distance">Closest First</option>
          <option value="busiest">Most Flights</option>
        </select>
      </label>


      {isLoading && <p>Loading airports...</p>}
      {error && <p>{error}</p>}
      {!isLoading && !error && sortedAirports.map((airport) => (
        <div className="airport-card" key={airport.name}>
          <h3>{airport.name} ({airport.code})</h3>
          <p>{airport.location} - {airport.milesAway} miles from Nauvoo </p>
          <p>Estimated drive time: {airport.driveTime}</p>
          {airport.note && <p style={{fontStyle:"italic"}}>{airport.note}</p>}
        </div>
      ))}

      <br></br>

      
      

      <br></br>
      <Footer></Footer>
    </div>
  );
};

export default TravelInfo;