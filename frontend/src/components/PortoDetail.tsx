import { Heart, Share2, Github, Eye, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { data, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { API_URL } from "../services/api";



export default function PortoDetail({ data }: any) {
  const navigate = useNavigate();
    const [liked, setLiked] = useState(false)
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
  return (
    <>
      {/* IMAGE SECTION */}
      <div className="relative w-full mt-10">
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-[400px] object-cover rounded-2xl"
        />

        {/* BUTTON VISIT SITE */}
        <a
          href={data.link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-0 right-0  bg-black text-white !px-6 !py-3 rounded-tl-2xl text-md hover:bg-gray-800 transition"
        >
          <div className="flex items-center justify-center gap-2 !pl-3">
            Visit Site <ArrowUpRight />
          </div>
        </a>
      </div>

      {/* CONTENT */}
      <div className="!mt-6 text-white">
        {/* TITLE */}
        <h1 className="text-2xl font-bold">{data.title}</h1>

        {/* SHORT DESC + ACTION */}
        <div className="flex items-center justify-between !mt-2">
          <p className="text-gray-600 text-sm">
            {data.short_description}
          </p>

          <div className="flex gap-3 text-gray-600">
            <button className="hover:text-black" onClick={() => window.open(data.link)}>
              <Eye size={18} />
            </button>
            <button className="hover:text-black" onClick={() => window.open(data.github)}>
              <Github size={18} />
            </button>
            <button className="hover:text-black"  onClick={() => handleShare()}>
              <Share2 size={18} />
            </button>
            <button className="hover:text-red-500" onClick={(e) => handleLike(e, data.id)}>
              <Heart size={18} fill={liked ? 'red' : ''} />
            </button>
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