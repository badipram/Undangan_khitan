import {motion} from 'framer-motion'
import header from './assets/header.png'
import music from './assets/music.mp3'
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
  const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

const zoomIn = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
    },
  },
};
  return (
    <>
    <audio autoPlay loop>
      <source src={music} type="audio/mpeg" />
    </audio>
      <section className="container">
        <motion.div
          className="header"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img src={header} alt="Undangan Khitan" />
        </motion.div>
        <div className="content">
          <motion.img
            src={foto}
            alt="Foto"
            className="foto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          />
          <motion.img
            src={assalamualaikum}
            alt="Assalamualaikum"
            className="assalamualaikum"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          />
          <motion.h3
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/I Untuk menghadiri acara Walimatul Khitan putra kami:
          </motion.h3>

          <motion.img
            src={pembatas_nama_atas}
            className="pembatas-nama-atas"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />

          <motion.img
            src={nama}
            className="isi-nama"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />

          <motion.img
            src={pembatas_nama_bawah}
            className="pembatas-nama-bawah"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />

          <motion.h3
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            Putra keempat dari Bapak Sudarmanto & Ibu Astri
          </motion.h3>

          <motion.img
            src={pembatas_tanggal_atas}
            className="pembatas-tanggal-atas"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />

          <motion.img
            src={isi_tanggal}
            className="isi-tanggal"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />

          <motion.img
            src={pembatas_tanggal_bawah}
            className="pembatas-tanggal-bawah"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          />

          <motion.h3
            variants={zoomIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
>
            Merupakan suatu kehormatan apabila Bapak/Ibu /Saudara/I berkenan hadir untuk memberikan doa restu kepada putra kami.
          </motion.h3>

        

          <motion.img
            src={wassalamualaikum}
            className="wassalamualaikum"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />

          <motion.img
            src={QR}
            alt="QR"
            className="qr-code"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </div>
        <motion.div
          className="footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <img src={footer} alt="Footer" />
        </motion.div>
      </section>
    </>
  )
}

export default App
