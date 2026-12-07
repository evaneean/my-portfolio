function Card () {
    const title = "My Awesome Project";
    const description = "This is a description of something cool I built. My description is that I like to play video games and code and stuff I guess. I did this to show that I could make a card component.";
    const emoji="👍";
    const fact = "I can play piano, guitar and drums.";
    return (
        <div className="card">
        <span style={{fontSize: "48px"}}>{emoji}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <h2>{fact}</h2>
        </div>
    );
}
export default Card;