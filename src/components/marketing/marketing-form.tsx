'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { handleGenerateMarketingCopy } from '@/lib/actions';
import { useState } from 'react';
import { Loader2, Sparkles, Copy } from 'lucide-react';

const formSchema = z.object({
  productName: z.string().min(2, {
    message: 'Product name must be at least 2 characters.',
  }),
  productFeatures: z.string().min(10, {
    message: 'Please describe the features in at least 10 characters.',
  }),
  targetAudience: z.string().min(10, {
    message: 'Please describe the audience in at least 10 characters.',
  }),
});

type MarketingCopy = {
    productDescription: string;
    adSnippet: string;
    socialMediaPost: string;
}

export function MarketingForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCopy, setGeneratedCopy] = useState<MarketingCopy | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: '',
      productFeatures: '',
      targetAudience: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedCopy(null);
    try {
      const result = await handleGenerateMarketingCopy(values);
      if (result) {
        setGeneratedCopy(result);
        toast({
            title: "Success!",
            description: "New marketing copy has been generated."
        })
      } else {
        throw new Error("Failed to generate copy.");
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'There was a problem with the AI request.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
        description: "Copied to clipboard!",
    })
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="productName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Companion AI" {...field} />
                  </FormControl>
                  <FormDescription>
                    The public name of your virtual chat product.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="targetAudience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Audience</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Remote teams, online students" {...field} />
                  </FormControl>
                  <FormDescription>
                    Who is this product for?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="productFeatures"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Features</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe what your product does, its key features, and what makes it unique."
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Generate Copy
          </Button>
        </form>
      </Form>
      {generatedCopy && (
        <div className="mt-12 space-y-8 border-t pt-8">
            <h3 className="text-2xl font-bold">Generated Copy</h3>
            <div className="space-y-2 relative">
                <Label className="text-base font-semibold">Product Description</Label>
                <Button variant="ghost" size="icon" className="absolute top-0 right-0" onClick={() => handleCopyToClipboard(generatedCopy.productDescription)}>
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy</span>
                </Button>
                <Textarea readOnly value={generatedCopy.productDescription} className="min-h-[150px] bg-muted/50 text-base"/>
            </div>
            <div className="space-y-2 relative">
                <Label className="text-base font-semibold">Ad Snippet</Label>
                <Button variant="ghost" size="icon" className="absolute top-0 right-0" onClick={() => handleCopyToClipboard(generatedCopy.adSnippet)}>
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy</span>
                </Button>
                <Textarea readOnly value={generatedCopy.adSnippet} className="bg-muted/50 text-base" />
            </div>
            <div className="space-y-2 relative">
                <Label className="text-base font-semibold">Social Media Post</Label>
                <Button variant="ghost" size="icon" className="absolute top-0 right-0" onClick={() => handleCopyToClipboard(generatedCopy.socialMediaPost)}>
                    <Copy className="h-4 w-4" />
                    <span className="sr-only">Copy</span>
                </Button>
                <Textarea readOnly value={generatedCopy.socialMediaPost} className="bg-muted/50 text-base" />
            </div>
        </div>
      )}
    </>
  );
}
