function card(plate,title){
    return( <div style={{border:'2px solid red', padding:'20px 16px', width:'230px',backgroundColor:'pink',height:'350px',borderRadius:'7px'}}>
      <img style={{width:'200px'}} src={plate} alt="title" />
       <h1>{title}</h1>
       <p>Get the app now to start ordering your favorite dishes</p>
    </div>)
}

export default card