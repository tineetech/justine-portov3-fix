import { Heart, Share2, Github, Eye, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { data, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { API_URL } from "../services/api";
import { images } from "ionicons/icons";



export default function PortoDetail({ data }: any) {
  const navigate = useNavigate();
    const [liked, setLiked] = useState(false)
    const [currentImage, setCurrentImage] = useState(0)
    const [previewOpen, setPreviewOpen] = useState(false)
    const [previewImage, setPreviewImage] = useState("")
    const [fade, setFade] = useState(true)
    const [loading, setLoading] = useState(true)

    const images = data?.image ?? []

    const handleLike = async (e: any, projectId: number) => {
        e.stopPropagation();

        try {
            const res = await fetch(`${API_URL}/projects/like/${projectId}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
            });

            if (res.ok) {
              setLiked(!liked)
            }
        } catch (error) {
            console.error("Error like project:", error);
        }
    };

    console.log(data)
    const handleShare = async () => {
      try {

        const title = data.title
          .toLowerCase()

        const encodedTitle = encodeURIComponent(title)

        const shareUrl = `${window.location.origin}${window.location.pathname}?porto=${encodedTitle}`

        await navigator.clipboard.writeText(shareUrl)

        Swal.fire({
          title: 'Success!',
          text: 'Link berhasil di copy.',
          timer: 2000,
          icon: 'success'
        })


      } catch (error) {
        console.error("Share failed:", error)
      }
    };
    
    useEffect(() => {
      if (data && images.length >= 0) {
        setLoading(false)
      }
    }, [data])
    
    useEffect(() => {
      if (images.length <= 1) return

      const interval = setInterval(() => {

        setFade(false) // mulai fade out

        setTimeout(() => {
          setCurrentImage((prev) => (prev + 1) % images.length)
          setFade(true) // fade in gambar baru
        }, 400)

      }, 4000)

      return () => clearInterval(interval)
    }, [images])

    if (!data || images.length === 0) {
      return (
        <div className="w-full mt-10 animate-pulse">
          <div className="w-full h-[400px] bg-[#202022] rounded-2xl"></div>

          <div className="!mt-6 space-y-3">
            <div className="h-6 !mt-3 bg-[#202022] rounded w-1/3"></div>
            <div className="h-4 !mt-3 bg-[#202022] rounded w-2/3"></div>
            <div className="h-4 !mt-3 bg-[#202022] rounded w-1/2"></div>
          </div>
        </div>
      )
    }
  return (
    <>
      {/* IMAGE SECTION */}
      <div className="relative overflow-hidden rounded-2xl w-full mt-10">
        {
          data?.image && data.image.length > 1 ? (
            <div className="relative group w-full mt-10">

              <img
                src={data.image[currentImage]}
                alt={data.title}
                onClick={() => {
                  setPreviewImage(data.image[currentImage])
                  setPreviewOpen(true)
                }}
                className={`w-full rounded-2xl h-[200px] md:h-[400px] object-cover transition-opacity duration-500 ease-in-out ${
                  fade ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* HOVER OVERLAY */}
              <div
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 cursor-pointer"
                onClick={() => {
                  setPreviewImage(data.image[currentImage])
                  setPreviewOpen(true)
                }}
              >
                <Eye size={40} className="text-white" />
              </div>

            </div>
          ) : (
            <img
              src={data?.image?.[0] ?? "/images/projects-default.png"}
              alt={data?.title}
              className="w-full h-[400px] object-cover rounded-2xl"
            />
          )
        }


        {
          previewOpen && (
            <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">

              {/* CLOSE BUTTON */}
              <button
                className="absolute top-6 right-6 text-white text-3xl"
                onClick={() => setPreviewOpen(false)}
              >
                ✕
              </button>

              {/* IMAGE */}
              <img
                src={previewImage}
                className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
              />

            </div>
          )
        }
          
        <div className="flex justify-center gap-2 !mt-3">

          {images.map((_, index: number) => (
            <div
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`h-2 rounded-full cursor-pointer transition-all duration-300
                ${index === currentImage 
                  ? "w-6 bg-yellow-400" 
                  : "w-2 bg-gray-500"
                }`}
            />
          ))}

        </div>
        {/* BUTTON VISIT SITE */}
        {
          !loading && data && data.link !== null && (
            <a
              href={data.link}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-[20px] right-0  bg-black text-white !px-6 !py-3 rounded-tl-2xl text-md hover:bg-gray-800 transition"
            >
              <div className="flex items-center justify-center gap-2 !pl-3">
                Visit Site <ArrowUpRight />
              </div>
            </a>
          )
        }
      </div>

      {/* CONTENT */}
      <div className="!mt-6 text-white">
        {/* TITLE */}

        {/* SHORT DESC + ACTION */}
        <div className="flex flex-col md:flex-row justify-between !mt-5">
          <div className="md:w-[80%]">
            <h1 className="text-2xl font-bold">{data.title}</h1>
            {/* <p className=""> */}
              <div
                className="text-gray-600 text-sm"
                dangerouslySetInnerHTML={{ __html: data.short_description }}
              />
            {/* </p> */}
          </div>

          <div className="flex gap-3 flex-col text-gray-600/80 !mt-5 md:!mt-0">
            <div className="flex gap-3  justify-between">
              <button className="hover:text-[hsl(45,54%,58%)] transition-all ease-in-out" onClick={() => window.open(data.link)}>
                <Eye size={18} />
              </button>
              {
                data.github !== '#' ? (
                  <button className="hover:text-[hsl(45,54%,58%)] transition-all ease-in-out" onClick={() => window.open(data.github)}>
                    <Github size={18} />
                  </button>
                ) : ''
              }
              <button className="hover:text-[hsl(45,54%,58%)] transition-all ease-in-out"  onClick={() => handleShare()}>
                <Share2 size={18} />
              </button>
              <button className="hover:text-[hsl(45,54%,58%)] transition-all ease-in-out" onClick={(e) => handleLike(e, data.id)}>
                <Heart size={18} fill={liked ? 'hsl(45, 54%, 58%)' : ''} />
              </button>
            </div>
            <div>
              {
                data.cta_buatkansaya == 1 ? (
                  <button className="btn-ak w-full !mt-2 md:!mt-0" onClick={() => {
                    
                    const title = data.title
                      .toLowerCase()

                    const encodedTitle = encodeURIComponent(title)

                    const shareUrl = `${window.location.origin}${window.location.pathname}?porto=${encodedTitle}`
                    const message = `
                      Halo Justine, saya ingin dibuatkan seperti ini juga dong, detailnya boleh tolong di jelaskan ya. terimakasih! 
                      ${shareUrl}
                    `;
                    window.open('https://api.whatsapp.com/send/?phone=6287774487198&text=' + message)
                  }}>Buatkan Saya </button>
                ) : ('')
              }
            </div>
          </div>
        </div>

        {/* DETAIL DESCRIPTION */}
        <div
          className="!mt-6 prose max-w-none"
          dangerouslySetInnerHTML={{ __html: data.description }}
        />

        {/* META INFO */}
        <div className="!mt-6 text-sm text-gray-400 flex gap-4">
          <span>{data.date}</span>
          <span>•</span>
          <span>{data.category}</span>
        </div>
      </div>
    </>
  );
}