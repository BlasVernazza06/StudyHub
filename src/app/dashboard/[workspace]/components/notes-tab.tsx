import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent} from "@/components/ui/tabs";
import { Plus } from "lucide-react"; // icono para el botón

const tabs = [
    {
      name: 'Explore',
      value: 'explore',
      content: (
        <>
          Discover <span className='text-foreground font-semibold'>fresh ideas</span>, trending topics, and hidden gems
          curated just for you. Start exploring and let your curiosity lead the way!
        </>
      )
    },
    {
      name: 'Favorites',
      value: 'favorites',
      content: (
        <>
          All your <span className='text-foreground font-semibold'>favorites</span> are saved here. Revisit articles,
          collections, and moments you love, any time you want a little inspiration.
        </>
      )
    },
    {
      name: 'Surprise Me',
      value: 'surprise',
      content: (
        <>
          <span className='text-foreground font-semibold'>Surprise!</span> Here&apos;s something unexpected—a fun fact, a
          quirky tip, or a daily challenge. Come back for a new surprise every day!
        </>
      )
    }
]

export default function NotesTabs() {
    return (
        <div className='w-full mt-10 max-w-md'>
            <Tabs defaultValue='explore' className='gap-4'>
                <TabsList className='w-max bg-background rounded-none border-b p-0 flex gap-1'>
                    {tabs.map(tab => (
                        <TabsTrigger
                            key={tab.value}
                            value={tab.value}
                            className='
                                rounded-none border-0 border-b-2 border-transparent 
                                text-muted-foreground
                                data-[state=active]:border-primary 
                                data-[state=active]:text-primary 
                                data-[state=active]:bg-transparent
                                dark:data-[state=active]:text-primary
                                dark:data-[state=active]:bg-transparent
                                h-full px-2
                            '
                        >
                            {tab.name}
                        </TabsTrigger>
                    ))}

                    {/* Botón de nueva nota, más pequeño */}
                    <TabsTrigger
                        value="new-note"
                        className='
                            group
                            rounded-lg border-transparent
                            text-muted-foreground
                            data-[state=active]:border-primary
                            data-[state=active]:text-primary
                            data-[state=active]:bg-transparent
                            hover:text-white
                            hover:border-primary
                            hover:bg-primary/30
                            w-max flex items-center justify-center
                            px-2 h-6
                        '
                    >
                        <Plus className="w-2 h-2 text-current group-hover:text-white" />
                    </TabsTrigger>

                </TabsList>

                {tabs.map(tab => (
                    <TabsContent key={tab.value} value={tab.value}>
                        <p className='text-muted-foreground text-sm'>{tab.content}</p>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}
