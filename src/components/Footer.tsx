'use client'

export function Footer() {
  const aiTools = [
    'Runway Gen-4',
    'Kling 2', 
    'Veo 3',
    'Higgsfield AI',
    'Hailuo Minimax 2',
    'Midjourney',
    'Leonardo AI',
    'Krea AI',
    'Runway',
    'Suno AI',
    'ElevenLabs'
  ]

  return (
    <footer className="relative py-20 bg-foreground text-background">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-12 gap-12">
          {/* Logo and Description */}
          <div className="col-span-12 md:col-span-4">
            <div>
              <div className="font-bagel text-background text-3xl tracking-wider mb-4">
                AUREON
              </div>
              <p className="text-background/70 leading-relaxed mb-6">
                Revolutionizing video production with intelligent AI that understands 
                creativity, storytelling, and human emotion.
              </p>
            </div>
          </div>

          {/* Tools We Use Section */}
          <div className="col-span-12 md:col-span-8">
            <div>
              <h4 className="font-black text-2xl text-background mb-4">TOOLS WE USE</h4>
              
              {/* AI Tools Description */}
              <p className="text-background/70 text-base mb-8 leading-relaxed">
                We leverage the latest AI technology to deliver cutting-edge video production. 
                Our toolkit combines the best generative AI models for video, audio, and visual content creation.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {aiTools.map((tool, index) => (
                  <div
                    key={tool}
                    className="text-background/80 hover:text-background gentle-animation text-sm font-medium"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Simplified */}
        <div className="border-t border-background/20 pt-8 mt-16">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-background/70 mb-4 md:mb-0">
              © 2026 AUREON. All rights reserved.
            </div>
            <div className="text-sm text-background/70">
              2847 HIGHLAND AVE. SUITE 310 BIRMINGHAM 35205, AL, USA
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}