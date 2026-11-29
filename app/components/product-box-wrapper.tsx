"use client";

import ProductBox from "@/components/visual_elements/visual-element-15-book-card";

export default function ProductBoxWrapper() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-12 py-8">
      <ProductBox title="The Starter Playbook" accentColor="#8b6dff" tiltAngle={15} thickness={50} />
      <ProductBox title="Well-Loved Edition" accentColor="#2563eb" tiltAngle={-12} thickness={70} wear={60} height={320} width={240} />
    </div>
  );
}
