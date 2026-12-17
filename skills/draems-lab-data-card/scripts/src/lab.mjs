// Standalone metadata questionnaire. The choices describe existing records only.
const labQuestion=(key,label,options,hint='',when)=>({key,label,options:[...options,'Unknown'],hint,when})
const onlyResearch=a=>a.labScope!=='Operations and equipment only'
const possibleHuman=a=>!['Non-human research only','Operations and equipment only'].includes(a.labScope)
const possibleShared=a=>a.labCustody!=='One institution, own work'
export const labProfile={
 id:'lab',title:'Bio & laboratory data',branches:['labCustody','labScope'],
 sections:['Stewardship','Record links','Documentation'],
 metrics:{tiffSignatures:'TIFF headers recognised',dicomSignatures:'DICOM file markers recognised',arraySignatures:'HDF5 or NumPy headers recognised',imageSignatures:'JPEG or PNG headers recognised'},
 intro:'Describe the records your lab holds, how they relate to each other and who controls their use.',
 sources:['Instrument archive','Image store','LIMS or sample register','Electronic lab notebook','Research database','Repository','Reports and file shares','Facility records','Other system'],
 units:['Studies','Datasets','Participants','Visits','Specimens','Aliquots','Runs','Images','Image series','Measurements','Annotations','Reports','Service jobs','Equipment records','Other records'],
 groups:[
  {title:'Who is responsible?',hint:'Use one card for records with the same permissions. Keep client projects separate if their terms differ.',fields:[
   labQuestion('labScope','What do these records cover?',['Human participants or specimens','Non-human research only','Mixed or unclear origin','Operations and equipment only'],'Include human-derived material even when names have been removed.'),
   labQuestion('labCustody','Whose work does the lab hold?',['One institution, own work','Shared facility or client work','Consortium or collaborators','Third-party repository','Several arrangements']),
   labQuestion('labAuthority','Who decides on secondary use?',['Institution or data committee','Client or sponsor','Several parties together','Repository or original provider','Unresolved'],'Custody alone does not establish permission.'),
   labQuestion('labContract','What do provider, sponsor or client terms cover?',['Documented reuse within scope','Additional permission needed','Internal work only','No onward use','Separate agreements vary'],'Answer for the intended use and recipient.',possibleShared),
   labQuestion('labConsent','What is documented for the proposed secondary use?',['Scope reviewed and documented','Review pending','Research use only','Use excluded','Terms vary across records'],'Consider participant permissions and institutional review. Leave individual details out.',possibleHuman),
   labQuestion('labKey','Could someone reconnect the data to a person?',['Identifying details remain','Codes with a separate key','No known route after review','Assessment pending'],'Include embedded labels, images and linked information.',possibleHuman)
  ]},
  {title:'What is connected?',hint:'Count each kind of record separately. Multiple images or measurements can belong to a single specimen.',fields:[
   labQuestion('labPrimary','What is the main record type?',['Imaging','Instrument measurements','Sequence data','Observations and reports','Labels or annotations','Mixed research outputs'],'',onlyResearch),
   labQuestion('labLevel','What is available?',['Original files and derived results','Original files only','Derived results only','Summary reports only','Metadata only']),
   labQuestion('labLineage','How well can records be linked back to their source?',['Stable IDs across sources','Stable IDs in one system','Partial crosswalk','No links retained'],'Describe coverage only. Never enter identifiers.'),
   labQuestion('labRepeats','Can repeated observations be distinguished?',['Flagged consistently','Partly flagged','Not distinguishable','No repeats in scope'],'Repeated observations and file copies are different counts.',onlyResearch),
   labQuestion('labLabels','What is known about annotation provenance?',['Expert review documented','Automated only','Mixed origins tracked','Origins missing','No annotations'],'',onlyResearch),
   labQuestion('labOperations','Which facility records are available?',['Maintenance and service','Bookings and utilisation','Audit or quality records','Mixed operational logs'],'Leave out staff names and account details.',a=>!onlyResearch(a))
  ]},
  {title:'Can a reviewer interpret it?',hint:'Only describe existing documentation and checks. No record contents or sample links are needed.',fields:[
   labQuestion('labDictionary','Are field definitions and units available?',['Complete documentation','Partial documentation','Missing','Not applicable']),
   labQuestion('labQuality','Is quality status recorded?',['Per record','Per batch or study','Summary only','Not recorded']),
   labQuestion('labExport','What can the lab access?',['Documented open export','Native files and export','Vendor software required','Controlled workspace only','No export available']),
   labQuestion('labReview','Has disclosure risk been reviewed?',['Reviewed for this scope','Review pending','Further exclusions needed','Transfer prohibited'],'Include headers, embedded labels, rare combinations and small groups.')
  ]}
 ],
 formats:{
  'Imaging':['ome.tif','ome.tiff','ome.zarr','tif','tiff','svs','ndpi','nd2','czi','lif','lsm','vsi','scn','mrxs','ims','dcm','dicom','nii','nii.gz','nrrd','mha','mhd','jpg','jpeg','png','bmp','webp'],
  'Sequence and alignment':['fa','fna','faa','fasta','fq','fastq','fa.gz','fasta.gz','fq.gz','fastq.gz','sam','bam','bai','cram','crai','vcf','vcf.gz','bcf','bed','gff','gtf','fai','fast5','pod5'],
  'Instrument and signal files':['fcs','mzml','mzxml','mzid','imzml','cdf','abf','edf','bdf','fid','wiff','mgf','mzdata','dta'],
  'Research tables and arrays':['h5','hdf','hdf5','h5ad','loom','rds','rdata','mat','npy','npz','mtx','nc','parquet','feather','arrow','csv','csv.gz','tsv','tsv.gz','xls','xlsx','ods','sas7bdat','xpt','sav'],
  'Metadata and databases':['xml','json','jsonl','yaml','yml','sql','db','sqlite','sqlite3','mdb'],
  'Reports and documentation':['pdf','doc','docx','md','rtf','txt','html','pptx','odt'],
  'Ambiguous binary formats':['dat','bin','raw']
 }
}
export function labReview(a,volumes=[]){
 const out=[]
 const add=(when,text)=>{if(when)out.push(text)}
 add(!a.labScope||['Unknown','Mixed or unclear origin'].includes(a.labScope),'Separate human, non-human and unclassified records before reviewing reuse.')
 add(!possibleHuman(a)&&volumes.some(v=>v.unit==='Participants'&&v.count>0),'Participant counts conflict with the stated scope. Recheck the collection type and permissions before sharing.')
 add(possibleShared(a)&&a.labContract!=='Documented reuse within scope','Check the rights of each client, provider and sponsor separately.')
 add(!a.labAuthority||['Unknown','Unresolved'].includes(a.labAuthority),'Identify who can authorise the intended use.')
 if(possibleHuman(a)){
  add(true,'Keep participant details, linkage keys and small identifying groups out of the card. Have the responsible institution review any proposed release.')
  add(a.labConsent!=='Scope reviewed and documented','The intended secondary use needs a documented scope decision.')
  add(a.labKey!=='No known route after review','Review re-identification risk, including coded records and embedded labels.')
  add(a.personal==='None identified'&&['Identifying details remain','Codes with a separate key'].includes(a.labKey),'Reconcile the personal data answer with the reported identifiers or linkage key.')
 }
 add(a.labReview!=='Reviewed for this scope','The disclosure review is open or the transfer is restricted.')
 add(['Internal work only','No onward use'].includes(a.labContract)||a.labConsent==='Use excluded'||a.labReview==='Transfer prohibited','This scope includes a reported use or transfer prohibition. Keep it out of any proposed release.')
 add(a.labLevel==='Derived results only'||a.labLevel==='Summary reports only','Distinguish derived results from the original observations.')
 add(a.labLineage!=='Stable IDs across sources'&&a.labLineage!=='Stable IDs in one system','Confirm which records can be linked before describing a complete collection.')
 add(onlyResearch(a)&&a.labRepeats!=='Flagged consistently'&&a.labRepeats!=='No repeats in scope','Do not count repeat observations as separate subjects or specimens.')
 add(a.labLabels==='Origins missing'||a.labLabels==='Automated only','Separate annotations with documented expert review from all other labels.')
 add(!['Complete documentation','Not applicable'].includes(a.labDictionary),'Record which field definitions or units are missing.')
 add(a.labQuality==='Not recorded'||a.labQuality==='Summary only','Quality status is unavailable for individual records.')
 add(['Vendor software required','Controlled workspace only','No export available'].includes(a.labExport),'Check the permitted access method before planning an export.')
 add(a.labExport==='Controlled workspace only'&&a.delivery==='File transfer','The proposed file transfer conflicts with workspace-only access.')
 return out
}
