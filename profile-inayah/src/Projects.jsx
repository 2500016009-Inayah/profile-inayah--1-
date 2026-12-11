const projects = [
  {
    id: 1,
    title: 'RentGo Dashboard',
    description: 'Dashboard manajemen rental mobil dan motor untuk memantau keuangan, transaksi, pemasukan, pengeluaran, dan laporan bisnis.',
    tech: 'HTML, Tailwind CSS, JavaScript',
    image: '/img1.png',
  },
  {
    id: 2,
    title: 'Batik Nusantara',
    description: 'Website promosi batik lokal untuk memperkenalkan kerajinan UMKM, menampilkan keindahan motif batik, dan melestarikan budaya Indonesia.',
    tech: 'HTML, CSS, JavaScript',
    image: '/img2.png',
  },
  {
    id: 3,
    title: 'RentGo WEB',
    description: 'Website RentGo bertujuan memudahkan pelanggan menyewa mobil dan motor secara online, mulai dari memilih kendaraan, melakukan pemesanan, hingga membayar dan memantau riwayat pesanan dalam satu tempat.',
    tech: 'HTML, Tailwind CSS, JavaScript',
    image: '/img3.png',
  },
]

function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Proyek</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.id} className="card">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="card-img"
              />
            ) : (
              <div className="card-img placeholder">{project.title.charAt(0)}</div>
            )}
            <div className="card-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.tech}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects