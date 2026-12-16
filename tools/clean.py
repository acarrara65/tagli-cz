import cv2, numpy as np
src=cv2.imread('/mnt/project-files/Meat Cuts/Gemini_Generated_Image_76wwox76wwox76ww.jpeg')
c=src[210:570,60:680]
c=cv2.resize(c,(1240,720),interpolation=cv2.INTER_LANCZOS4)
OUT=[(375,12,560,82),(585,12,790,82),(815,42,925,80),(980,32,1110,97),(1072,186,1155,223),(1076,322,1155,360),(1076,428,1185,468),(1030,526,1190,625),(45,432,255,502),(75,556,332,624),(505,527,685,592),(705,512,826,578)]
IN=[(255,168,340,230),(405,170,445,200),(495,170,635,265),(690,148,730,180),(705,188,808,220),(880,163,920,195),(818,240,955,368),(960,285,998,320),(356,282,454,348),(530,361,582,395),(688,361,742,395),(383,435,437,469),(913,435,967,469)]
out=c.copy()
mask=np.zeros(c.shape[:2],np.uint8)
for x0,y0,x1,y1 in OUT:
    mask[y0:y1,x0:x1]=255
# keep leader lines: dark pixels in OUT rects that are thin lines -> drop; we just repaint bg
bg=np.median(c[5:40,5:60].reshape(-1,3),axis=0)
blur=cv2.medianBlur(c,31)
diff=np.abs(c.astype(int)-blur.astype(int)).max(2)
m2=np.zeros_like(mask)
for x0,y0,x1,y1 in IN:
    m2[y0:y1,x0:x1]=(diff[y0:y1,x0:x1]>22)*255
m2=cv2.dilate(m2,np.ones((7,7),np.uint8))
out=cv2.inpaint(c,m2,7,cv2.INPAINT_TELEA)
# outside labels: inpaint large areas (background is smooth)
out=cv2.inpaint(out,mask,9,cv2.INPAINT_TELEA)
cv2.imwrite('cow_clean.png',out)
