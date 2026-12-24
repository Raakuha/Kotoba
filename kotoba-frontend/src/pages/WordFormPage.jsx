import { useParams, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { createWord, getWord, updateWord } from '../api';

const emptyForm  ={
    word: '',
    reading: '',
    meaning: '',
    jlpt_level: 'N5',
    word_type: '',
    sentence: '',
    sentence_translation: '',
    notes: ''
}
function WordFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() =>{
    if(!id) return
    getWord(id).then((data) =>{
        if(!data){
            navigate(`/words/${id}`)
            return
        }


        setForm({
            word : data.word,
            reading: data.reading,
            meaning: data.meaning,
            jlpt_level: data.jlpt_level,
            word_type: data.word_type,
            sentence: data.sentence ?? '',
            sentence_translation: data.sentence_translation ?? '',
            notes: data.notes ?? ''

        })
    })
  }, [id, navigate])



  function handleChange(event){
    const {name, value} = event.target

    setForm({ ...form, [name]: value})
  }

  async function handleSubmit(event){
    event.preventDefault()


    const response =(id) ? await updateWord(id, form) : await createWord(form)
    const data = await response.json()

    if(response.status === 422){
        setErrors(data.errors)
        return

    }

    navigate(`/words/${data.id}`)

  }


  return (
     <section>
      <h2>{id ? 'Edit kata' : 'Tambah kata'}</h2>

      <form className="word-form" onSubmit={handleSubmit}>
        <label className="field">
          Kata
          <input name="word" value={form.word} onChange={handleChange} />
          {errors.word && <span className="error">{errors.word[0]}</span>}
        </label>

        <label className="field">
          Cara baca (kana)
          <input name="reading" value={form.reading} onChange={handleChange} />
          {errors.reading && <span className="error">{errors.reading[0]}</span>}
        </label>

        <label className="field">
          Arti
          <input name="meaning" value={form.meaning} onChange={handleChange} />
          {errors.meaning && <span className="error">{errors.meaning[0]}</span>}
        </label>

        <label className="field">
          Level JLPT
          <select name="jlpt_level" value={form.jlpt_level} onChange={handleChange}>
            <option value="N5">N5</option>
            <option value="N4">N4</option>
            <option value="N3">N3</option>
            <option value="N2">N2</option>
            <option value="N1">N1</option>
          </select>
          {errors.jlpt_level && <span className="error">{errors.jlpt_level[0]}</span>}
        </label>

        <label className="field">
          Jenis kata
          <select name="word_type" value={form.word_type} onChange={handleChange}>
            <option value="">Pilih jenis kata</option>
            <option value="kata benda">kata benda</option>
            <option value="kata kerja">kata kerja</option>
            <option value="kata sifat-i">kata sifat-i</option>
            <option value="kata sifat-na">kata sifat-na</option>
            <option value="kata keterangan">kata keterangan</option>
          </select>
          {errors.word_type && <span className="error">{errors.word_type[0]}</span>}
        </label>

        <label className="field">
          Contoh kalimat (boleh kosong)
          <textarea name="sentence" value={form.sentence} onChange={handleChange} />
        </label>

        <label className="field">
          Terjemahan kalimat (boleh kosong)
          <textarea name="sentence_translation" value={form.sentence_translation} onChange={handleChange} />
        </label>

        <label className="field">
          Catatan (boleh kosong)
          <textarea name="notes" value={form.notes} onChange={handleChange} />
        </label>

        <button type="submit">Simpan</button>
      </form>
    </section>
  );
}

export default WordFormPage;