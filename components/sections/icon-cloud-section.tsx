// import { IconCloud } from "@/components/magicui/icon-cloud";

import { IconCloud } from "../ui/icon-cloud";
import demoimage from "@/assets/images/wipes/1.webp";
import { motion } from "framer-motion";

const img1 = "https://cdn.simpleicons.org/dart/dart";

const slugs = ["typescript", "javascript", "dart", "java", "react", "flutter", "android", "html5", "css3", "nodedotjs", "express", "nextdotjs", "prisma", "amazonaws", "postgresql", "firebase", "nginx", "vercel", "testinglibrary", "jest", "cypress", "docker", "git", "jira", "github", "gitlab", "visualstudiocode", "androidstudio", "sonarqube", "figma"];

export function IconCloudSection() {
  const images = slugs.map((slug) => `https://cdn.simpleicons.org/${slug}/${slug}`);
  const staticImges = [img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1, img1];

  return (
    // <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-lg border bg-background">
    //   <IconCloud images={images} />
    // </div>

    <section
      id="dealerlocator"
      className="  py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 space-y-4 lg:w-7/12 mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Find Our Nearest <span className=" text-primary">Dealers</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">Find our nearest dealer locations and get in touch with them for any queries</p>
        </motion.div>

        <div className=" w-full h-full">
          <IconCloud images={images} />
        </div>
      </div>
    </section>
  );
}
