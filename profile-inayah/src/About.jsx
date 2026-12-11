function About() {
  const name = 'Inayah Aulia Ramadhani'
  const nim = '2500016009'
  const prodi = 'Sistem Informasi'

  const skills = ['HTML', 'CSS', 'JavaScript', 'React JS', 'Git', 'Laravel', 'SQL', 'Design UI UX', 'Python']

  return (
    <section className="section" id="about">
      <h2>Tentang Saya</h2>
      <p className="bio">
        Halo, saya {name}, mahasiswa program studi {prodi} dengan NIM {nim}.
        Saya sedang menekuni pemrograman web dan menikmati proses mengubah
        ide menjadi tampilan yang rapi dan nyaman dilihat. Saat ini saya
        masih belajar dan terus berlatih lewat tugas-tugas kuliah, dengan
        harapan bisa membuat website yang bermanfaat suatu hari nanti.
      </p>

      <h3>Skills</h3>
      <ul className="skills">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
      {skills.length > 4 && (
        <p className="note">{skills.length} skill yang sedang dipelajari</p>
      )}
    </section>
  )
}

export default About