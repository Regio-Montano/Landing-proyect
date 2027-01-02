using System;
using System.IO;
using System.Text;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;
using System.Collections.Generic;
public class Studio {
 static string[] ids={"risk","plan","signals"};
 static string[] titles={"Como funciona a diversificação?","Planejamento em etapas","Como ler o mercado?"};
 static string[] subs={"Entenda a relação entre concentração e risco.","Organize objetivos, prazos e perguntas.","Aprenda a distinguir informação e opinião."};
 static string[][] scenes={
 new[]{"Um único ativo concentra a exposição.","Diversificar pode reduzir riscos específicos.","Diversificar não elimina todos os riscos.","Conheça o tema com a MarketCorp.","Considere custos, prazo e liquidez.","Conteúdo informativo. Investimentos envolvem riscos."},
 new[]{"Qual é o objetivo do seu planejamento?","Considere prazo, custos e liquidez.","Revise o plano conforme suas necessidades.","Veja o processo na MarketCorp.","Defina perguntas antes de decidir.","Conteúdo informativo. Investimentos envolvem riscos."},
 new[]{"Uma notícia não conta toda a história.","Compare fontes e observe o contexto.","Considere riscos antes de decidir.","Explore o conteúdo da MarketCorp.","Informação e opinião são diferentes.","Conteúdo informativo. Investimentos envolvem riscos."}};
 static string[] cta={"CONHEÇA O TEMA","VEJA O PROCESSO","EXPLORE O CONTEÚDO"};
 static ImageCodecInfo jpg=Array.Find(ImageCodecInfo.GetImageEncoders(),x=>x.MimeType=="image/jpeg");
 static void Text(Graphics g,string text,float x,float y,float width,float size,Color color,bool bold) {
  using(var f=new Font("Arial",size,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel))
  using(var b=new SolidBrush(color)){
   string line="";float yy=y;
   foreach(string word in text.Split(' ')){string next=line.Length==0?word:line+" "+word;
    if(line.Length>0&&g.MeasureString(next,f).Width>width){g.DrawString(line,f,b,x,yy);yy+=size*1.12f;line=word;}else line=next;
   }if(line.Length>0)g.DrawString(line,f,b,x,yy);
  }
 }
 static Bitmap Draw(Image image,int n,int w,int h,int slide,float progress,bool variant){
  Bitmap bmp=new Bitmap(w,h,PixelFormat.Format24bppRgb);
  using(Graphics g=Graphics.FromImage(bmp)){
   g.SmoothingMode=SmoothingMode.AntiAlias;g.InterpolationMode=InterpolationMode.HighQualityBicubic;g.TextRenderingHint=TextRenderingHint.AntiAliasGridFit;
   float scale=Math.Max((float)w/image.Width,(float)h/image.Height)*(1+0.035f*progress);
   float iw=image.Width*scale,ih=image.Height*scale;g.DrawImage(image,(w-iw)/2,(h-ih)/2,iw,ih);
   int gh=(int)(h*.68);using(var gr=new LinearGradientBrush(new Rectangle(0,0,w,gh),Color.FromArgb(238,5,20,39),Color.FromArgb(0,5,20,39),90f)){g.FillRectangle(gr,0,0,w,gh);}
   float pad=w*.065f,sz=Math.Min(w*.072f,h*.065f);Color mint=Color.FromArgb(101,226,200);
   Text(g,"MARKETCORP  /  GUIA BR",pad,h*.075f,w-2*pad,sz*.42f,mint,true);
   string title=slide<0?(variant?subs[n]:titles[n]):scenes[n][slide];
   Text(g,title,pad,h*.14f,w-2*pad,sz,Color.White,true);
   using(var b=new SolidBrush(Color.FromArgb(220,5,20,39)))g.FillRectangle(b,0,h*.86f,w,h*.14f);
   Text(g,cta[n]+"  →",pad,h*.87f,w-2*pad,sz*.42f,mint,true);
   Text(g,"Conteúdo informativo · Investimentos envolvem riscos",pad,h*.93f,w-2*pad,sz*.29f,Color.White,false);
  }return bmp;
 }
 static byte[] Jpeg(Bitmap b){using(var m=new MemoryStream())using(var p=new EncoderParameters(1)){
  p.Param[0]=new EncoderParameter(System.Drawing.Imaging.Encoder.Quality,88L);b.Save(m,jpg,p);return m.ToArray();
 }}
 static void Tag(BinaryWriter w,string s){w.Write(Encoding.ASCII.GetBytes(s));}
 static long Start(BinaryWriter w,string tag){Tag(w,tag);long p=w.BaseStream.Position;w.Write(0);return p;}
 static void End(BinaryWriter w,long p){long end=w.BaseStream.Position;w.BaseStream.Position=p;w.Write((int)(end-p-4));w.BaseStream.Position=end;if((end-p-4)%2!=0)w.Write((byte)0);}
 static void Z(BinaryWriter w,int n){w.Write(new byte[n]);}
 static void Video(string file,Image image,int n,int w,int h,int secs){
  int fps=12,count=fps*secs;var offsets=new List<Tuple<int,int>>();
  using(var stream=File.Create(file))using(var b=new BinaryWriter(stream)){
   long riff=Start(b,"RIFF");Tag(b,"AVI ");long hd=Start(b,"LIST");Tag(b,"hdrl");
   long av=Start(b,"avih");b.Write(1000000/fps);b.Write(0);b.Write(0);b.Write(0x10);b.Write(count);b.Write(0);b.Write(1);b.Write(w*h*3);b.Write(w);b.Write(h);Z(b,16);End(b,av);
   long sl=Start(b,"LIST");Tag(b,"strl");long sh=Start(b,"strh");Tag(b,"vids");Tag(b,"MJPG");b.Write(0);b.Write((short)0);b.Write((short)0);b.Write(0);b.Write(1);b.Write(fps);b.Write(0);b.Write(count);b.Write(w*h*3);b.Write(-1);b.Write(0);b.Write((short)0);b.Write((short)0);b.Write((short)w);b.Write((short)h);End(b,sh);
   long sf=Start(b,"strf");b.Write(40);b.Write(w);b.Write(h);b.Write((short)1);b.Write((short)24);Tag(b,"MJPG");b.Write(w*h*3);Z(b,16);End(b,sf);End(b,sl);End(b,hd);
   long mov=Start(b,"LIST");long origin=b.BaseStream.Position;Tag(b,"movi");
   for(int i=0;i<count;i++){float p=(float)i/count;int scene=Math.Min(3,(int)(p*4));
    using(Bitmap frame=Draw(image,n,w,h,scene,p,false)){byte[] data=Jpeg(frame);int off=(int)(b.BaseStream.Position-origin);long chunk=Start(b,"00dc");b.Write(data);End(b,chunk);offsets.Add(Tuple.Create(off,data.Length));}
   }End(b,mov);long idx=Start(b,"idx1");foreach(var x in offsets){Tag(b,"00dc");b.Write(0x10);b.Write(x.Item1);b.Write(x.Item2);}End(b,idx);End(b,riff);
  }
 }
 public static void Thumbnails(string root){
  string output=Path.Combine(root,"exports");Directory.CreateDirectory(output);
  for(int n=0;n<3;n++)using(Image im=Image.FromFile(Path.Combine(root,"assets",ids[n]+".jpg")))
   using(Bitmap b=Draw(im,n,1280,720,-1,0,false))
    File.WriteAllBytes(Path.Combine(output,"BR-THUMB-"+(n+1)+".jpg"),Jpeg(b));
 }
 public static void Run(string root,bool videos){
  string output=Path.Combine(root,"exports");Directory.CreateDirectory(output);
  for(int n=0;n<3;n++)using(Image im=Image.FromFile(Path.Combine(root,"assets",ids[n]+".jpg"))){
   if(!videos){
    for(int i=n;i<8;i+=3){int[,] sizes={{1080,1350},{1080,1080},{1080,1920},{1920,1080}};using(Bitmap b=Draw(im,n,sizes[i%4,0],sizes[i%4,1],-1,0,(i/3)%2==1))File.WriteAllBytes(Path.Combine(output,"BR-STATIC-"+(i+1)+".jpg"),Jpeg(b));}
    for(int c=n;c<4;c+=3)for(int s=0;s<6;s++)using(Bitmap b=Draw(im,n,1080,1080,s,0,false))File.WriteAllBytes(Path.Combine(output,"BR-CAROUSEL-"+(c+1)+"-"+(s+1)+".jpg"),Jpeg(b));
   }else{
    Video(Path.Combine(output,"BR-REEL-"+(n+1)+".avi"),im,n,720,1280,15);
    Video(Path.Combine(output,"BR-REEL-"+(n+4)+".avi"),im,n,720,1280,20);
    Video(Path.Combine(output,"BR-YOUTUBE-"+(n+1)+".avi"),im,n,1280,720,15);
   }
  }
 }
}
