import Link from "next/link";
import DarazButton1 from "../darazicon";

export default function SocialLinks() {
  return (
    <div className="flex h-16 items-center justify-center gap-4">
      {connects.map((connect, index) => (
        <Link
          key={index}
          href={connect.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center rounded-full p-1 transition-colors text-white bg-accent/70">
          <span className="absolute -inset-2 -z-10 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 opacity-0 blur transition-opacity duration-300 group-hover:opacity-100" />
          <span className=" text-primary transition-colors duration-200 group-hover:text-primary ">{connect.icons}</span>
          <span className="sr-only">{connect.name}</span>
        </Link>
      ))}
    </div>
  );
}

const connects = [
  {
    name: "Whatsapp",
    href: "https://api.whatsapp.com/send?phone=%2B9779851030301&context=ARBWBVhZV2RY_YxdeetUKWZjFwrCFZ1dOOi0-rbnrJTgKcGBjPaEy25TpnbsJZI93S8Qg5H0n-7AJxZhS-h1Zf8lbaF6IijOyVydBC8tPUVl4JknHyJ8phWWYFx4C3DpwFnDDgJM7uc2Im99a_fHj8q4PQ&source=FB_Page&app=facebook&entry_point=page_cta",
    icons: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 256 258">
        <defs>
          <linearGradient
            id="logosWhatsappIcon0"
            x1="50%"
            x2="50%"
            y1="100%"
            y2="0%">
            <stop
              offset="0%"
              stopColor="#1faf38"
            />
            <stop
              offset="100%"
              stopColor="#60d669"
            />
          </linearGradient>
          <linearGradient
            id="logosWhatsappIcon1"
            x1="50%"
            x2="50%"
            y1="100%"
            y2="0%">
            <stop
              offset="0%"
              stopColor="#f9f9f9"
            />
            <stop
              offset="100%"
              stopColor="#fff"
            />
          </linearGradient>
        </defs>
        <path
          fill="url(#logosWhatsappIcon0)"
          d="M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004"
        />
        <path
          fill="url(#logosWhatsappIcon1)"
          d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z"
        />
        <path
          fill="#fff"
          d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64"
        />
      </svg>
    ),
  },

  {
    name: "Location",
    href: "https://www.google.com/maps/place/Cashmere+Land/@27.7137997,85.3087041,776m/data=!3m2!1e3!4b1!4m6!3m5!1s0x39eb18fdaa400aa5:0xe1a5e2d29fd93e23!8m2!3d27.713795!4d85.311279!16s%2Fg%2F11b6lhh8ll?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D",
    icons: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 256 367">
        <path
          fill="#34a853"
          d="M70.585 271.865a371 371 0 0 1 28.911 42.642c7.374 13.982 10.448 23.463 15.837 40.31c3.305 9.308 6.292 12.086 12.714 12.086c6.998 0 10.173-4.726 12.626-12.035c5.094-15.91 9.091-28.052 15.397-39.525c12.374-22.15 27.75-41.833 42.858-60.75c4.09-5.354 30.534-36.545 42.439-61.156c0 0 14.632-27.035 14.632-64.792c0-35.318-14.43-59.813-14.43-59.813l-41.545 11.126l-25.23 66.451l-6.242 9.163l-1.248 1.66l-1.66 2.078l-2.914 3.319l-4.164 4.163l-22.467 18.304l-56.17 32.432z"
        />
        <path
          fill="#fbbc04"
          d="M12.612 188.892c13.709 31.313 40.145 58.839 58.031 82.995l95.001-112.534s-13.384 17.504-37.662 17.504c-27.043 0-48.89-21.595-48.89-48.825c0-18.673 11.234-31.501 11.234-31.501l-64.489 17.28z"
        />
        <path
          fill="#4285f4"
          d="M166.705 5.787c31.552 10.173 58.558 31.53 74.893 63.023l-75.925 90.478s11.234-13.06 11.234-31.617c0-27.864-23.463-48.68-48.81-48.68c-23.969 0-37.735 17.475-37.735 17.475v-57z"
        />
        <path
          fill="#1a73e8"
          d="M30.015 45.765C48.86 23.218 82.02 0 127.736 0c22.18 0 38.89 5.823 38.89 5.823L90.29 96.516H36.205z"
        />
        <path
          fill="#ea4335"
          d="M12.612 188.892S0 164.194 0 128.414c0-33.817 13.146-63.377 30.015-82.649l60.318 50.759z"
        />
      </svg>
    ),
  },
];
