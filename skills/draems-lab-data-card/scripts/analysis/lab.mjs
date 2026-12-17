// Signature checks only. No image pixels, health fields, sequence interpretation,
// header tags, identifiers, labels, or specimen-level values enter the report.
import {portion} from './archives.mjs'
const binary=['tiff','tif','ome.tif','ome.tiff','svs','dcm','dicom','h5','hdf5','h5ad','npy','jpg','jpeg','png']
export function domain(){
 return {binary,matches:s=>binary.includes(s),async readBinary(file,suffix){
  const b=await portion(file,0,Math.min(file.size,132))
  const starts=(seq,offset=0)=>seq.every((v,i)=>v===b[i+offset])
  if(['dcm','dicom'].includes(suffix)&&starts([68,73,67,77],128))return {dicomSignatures:1}
  if(starts([73,73,42,0])||starts([77,77,0,42])||starts([73,73,43,0])||starts([77,77,0,43]))return {tiffSignatures:1}
  if(starts([137,72,68,70,13,10,26,10])||starts([147,78,85,77,80,89]))return {arraySignatures:1}
  if(starts([255,216,255])||starts([137,80,78,71,13,10,26,10]))return {imageSignatures:1}
  throw Error('Unrecognised signature')
 }}
}
