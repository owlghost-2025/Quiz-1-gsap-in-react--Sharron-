import "../style/N.css";

export default function Navbar() {
  return (
    <div className="navbar-con zalando-sans-expanded-font">
      <div className="logo ">HOT 60 Pro</div>

      <div className="gam-spasi-con">
        <a>Gambaran</a>
        <a>Spesifikasi</a>
      </div>

      <div className="btn-con">
        <button className="zalando-sans-expanded-font">Beli</button>
      </div>
    </div>
  );
}