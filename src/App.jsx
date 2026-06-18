import header from './assets/header.png'
import foto from './assets/foto.png'
import assalamualaikum from './assets/assalamualaikum.png'
import pembatas_nama_atas from './assets/pembatas_nama_atas.png'
import pembatas_nama_bawah from './assets/pembatas_nama_bawah.png'
import pembatas_tanggal_atas from './assets/pembatas_tanggal_atas.png'
import pembatas_tanggal_bawah from './assets/pembatas_tanggal_bawah.png'
import isi_tanggal from './assets/isi_tanggal.png'
import nama from './assets/nama.png'
import wassalamualaikum from './assets/wassalamualaikum.png'
import QR from './assets/QR.png'
import footer from './assets/footer.png'
import './App.css'

function App() {
  return (
    <>
      <section className="container">
        <div className="header">
          <img src={header} alt="Undangan Khitan" />
        </div>
        <div className="content">
          <img src={foto} alt="Foto" className="foto" />
          <img src={assalamualaikum} alt="Assalamualaikum" className="assalamualaikum" />
          <h3>Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/I Untuk menghadiri walimatul khitan anak acara walimatul khitan putra kami:</h3>
          <img src={pembatas_nama_atas} alt="Pembatas Nama Atas" className="pembatas-nama-atas" />
          <img src={nama} alt="Isi Nama" className="isi-nama" />
          <img src={pembatas_nama_bawah} alt="Pembatas Nama Bawah" className="pembatas-nama-bawah" />
          <h3>Putra keempat dari Bapak Sudarmanto & Ibu Astri</h3>
          <img src={pembatas_tanggal_atas} alt="Pembatas Tanggal Atas" className="pembatas-tanggal-atas" />
          <img src={isi_tanggal} alt="Isi Tanggal" className="isi-tanggal" />
          <img src={pembatas_tanggal_bawah} alt="Pembatas Tanggal Bawah" className="pembatas-tanggal-bawah" />
          <h3>Merupakan suatu kehormatan apabila Bapak/Ibu /Saudara/I berkenan hadir untuk memberikan doa restu kepada putra kami.</h3>
          <img src={wassalamualaikum} alt="Wassalamualaikum" className="wassalamualaikum" />
          <img src={QR} alt="QR Code" className="qr-code" />
        </div>
        <div className="footer">
          <img src={footer} alt="Footer" />
        </div>
      </section>
    </>
  )
}

export default App
