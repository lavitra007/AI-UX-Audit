import { useDropzone } from 'react-dropzone'

export default function ImageUploader({ image, setImage }) {
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': [],
    },
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0]

      if (file) {
        setImage(URL.createObjectURL(file))
      }
    },
  })

  return (
    <div
      {...getRootProps()}
      className="border border-dashed border-white/20 rounded-3xl p-10 cursor-pointer bg-white/5 hover:bg-white/10 transition"
    >
      <input {...getInputProps()} />

      {image ? (
        <img
          src={image}
          alt="preview"
          className="rounded-2xl w-full h-[250px] object-cover"
        />
      ) : (
        <div className="text-center text-white/60">
          <p className="text-xl mb-2">Drop Screenshot Here</p>
          <p>Upload UI Design Screenshot</p>
        </div>
      )}
    </div>
  )
}