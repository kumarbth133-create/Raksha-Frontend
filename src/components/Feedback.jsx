function Feedback() {
  return (
    <div className="form">
      {/* <h3>Contact</h3> */}

      <div className="infields">
        <input type="text" placeholder="Enter your name" />
        <input type="email" placeholder="Enter your email" />
        {/* <input type="tel" placeholder="Enter your contact" /> */}
        {/* <input type="text" placeholder="Enter your address" /> */}

        {/* FIX: textarea instead of input */}
        <textarea placeholder="Enter your query"></textarea>
      </div>

      <div className="sub">
        {/* FIX: proper button */}
        <button type="submit">Submit</button>
      </div>
    </div>
  );
}

export default Feedback;