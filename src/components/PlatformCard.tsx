import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Download, ArrowRight, FileText } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

interface PlatformCardProps {
  name: string;
  api: string;
  description: string;
  features: string[];
  size: string;
  link: string;
  downloadLink: string;
  appDownloadLink: string;
  appDescription: string;
  limitations?: string;
}

const PlatformCard = ({
  name,
  api,
  description,
  features,
  size,
  link,
  downloadLink,
  appDownloadLink,
  appDescription,
  limitations,
}: PlatformCardProps) => {
  const descriptionBlocks = appDescription.split(/\n\s*\n/);

  return (
    <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold mb-2">{name}</h3>
          <p className="text-primary text-sm font-medium">{api}</p>
        </div>
        <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center">
          <span className="text-2xl font-bold text-primary-foreground">
            {name.charAt(0)}
          </span>
        </div>
      </div>

      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>

      <div className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start space-x-2">
            <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0" />
            <span className="text-sm text-foreground">{feature}</span>
          </div>
        ))}
      </div>

      {limitations && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
          <p className="text-sm text-foreground">{limitations}</p>
        </div>
      )}

      <div className="grid gap-3 mb-4 sm:grid-cols-2">
        <div className="flex flex-col gap-3">
          <Button
            asChild
            variant="hero"
            className="h-auto min-h-11 w-full justify-center whitespace-normal px-3 py-2 text-center leading-tight"
          >
            <a href={downloadLink} target="_blank" rel="noopener noreferrer">
              <Download className="h-4 w-4 shrink-0" />
              <span>Download Trial</span>
              <span className="text-xs">({size})</span>
            </a>
          </Button>
          <Button
            asChild
            variant="cta"
            className="h-auto min-h-11 w-full justify-center whitespace-normal px-3 py-2 text-center leading-tight"
          >
            <a
              href={appDownloadLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                toast.success("Download started", {
                  description: `Your ${name} app download is starting.`,
                })
              }
            >
              <Download className="h-4 w-4 shrink-0" />
              Download APP
            </a>
          </Button>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            asChild
            variant="outline"
            className="h-auto min-h-11 w-full justify-center whitespace-normal px-3 py-2 text-center leading-tight group"
          >
            <a href="/Installation Guide.pdf" target="_blank" rel="noopener noreferrer">
              Installation Guide
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>

          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="h-auto min-h-11 w-full justify-center whitespace-normal px-3 py-2 text-center leading-tight"
              >
                <FileText className="h-4 w-4 shrink-0" />
                Description
              </Button>
            </DialogTrigger>
            <DialogContent className="flex max-h-[85vh] flex-col overflow-hidden sm:max-w-2xl">
              <DialogHeader className="shrink-0 pr-8">
                <DialogTitle>{name} app description</DialogTitle>
              </DialogHeader>
              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto pr-2 text-sm leading-6 text-muted-foreground">
                {descriptionBlocks.map((block, index) => {
                  const lines = block.split("\n");
                  const heading = lines[0];
                  const contentLines = lines.slice(1);
                  const isSectionHeading = ["WHAT YOU CAN DO", "HOW YOU CONNECT", "GOOD TO KNOW"].includes(heading);
                  const bulletLines = contentLines.filter((line) => line.startsWith("• "));
                  const paragraphLines = contentLines.filter((line) => !line.startsWith("• "));

                  return (
                    <section key={`${heading}-${index}`} className="space-y-2">
                      {isSectionHeading ? (
                        <h3 className="font-semibold text-foreground">{heading}</h3>
                      ) : null}
                      {(!isSectionHeading && contentLines.length === 0) || paragraphLines.length > 0 ? (
                        <p>{!isSectionHeading && contentLines.length === 0 ? heading : paragraphLines.join(" ")}</p>
                      ) : null}
                      {bulletLines.length > 0 ? (
                        <ul className="list-disc space-y-2 pl-5">
                          {bulletLines.map((line) => (
                            <li key={line}>{line.slice(2)}</li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  );
                })}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        5-Day Trial • Full Features • No Credit Card Required
      </p>
    </Card>
  );
};

export default PlatformCard;
