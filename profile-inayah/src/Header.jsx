function Header() {
  const name = 'Inayah Aulia Ramadhani'
  const tagline = 'Mahasiswa Sistem Informasi | Web Development'
  const photo = null // ganti dengan URL foto, mis. '/foto.jpg'

  return (
    <header className="header">
      {photo ? (
        <img src={photo} alt={name} className="avatar" />
      ) : (
        <div className="avatar placeholder">{name.charAt(0)}</div>
      )}
      <h1>{name}</h1>
      <p className="tagline">{tagline}</p>
    </header>
  )
}

export default Header