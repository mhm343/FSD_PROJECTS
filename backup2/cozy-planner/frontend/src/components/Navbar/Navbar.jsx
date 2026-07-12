export default function Navbar() {

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >

      <input
        placeholder="Search..."
        style={{
          width: "350px",
          padding: "12px 20px",
          borderRadius: "30px",
          border: "1px solid #ddd",
          outline: "none"
        }}
      />

      <div style={{fontSize:"25px"}}>

        🔔 🌙

      </div>

    </div>

  );

}