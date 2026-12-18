import{r as s,j as e}from"./iframe-DPIDBWck.js";import{a as t,T as P}from"./TablePagination-BcmnRfQ6.js";import{T as l}from"./Table-Chj2x_En.js";import{T as d}from"./TableRow-QyahKO6D.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-CsEBCroR.js";import"./memoTheme-DBsPLnub.js";import"./styled-CdpRYkrV.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-D0xl-2Nh.js";import"./useSlot-BZY-O9bF.js";import"./mergeSlotProps-ClqQSdZP.js";import"./useForkRef-CjOgD4uQ.js";import"./KeyboardArrowRight-D1S1Znvf.js";import"./createSvgIcon-DmMIJ1cz.js";import"./SvgIcon-Ba4eDOO_.js";import"./PaginationItem-B6yW8VAj.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-CNUxOkgm.js";import"./useTimeout-Ce_hDtSe.js";import"./TransitionGroupContext-sGITzTat.js";import"./useEventCallback-Cvcn2nIi.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-Cb32zzHX.js";import"./CircularProgress-BUxW8qxJ.js";import"./OutlinedInput-Dhw18OvR.js";import"./useFormControl-CTm-DLMZ.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-BgJ6wzJR.js";import"./List-BkbC1Jtw.js";import"./SelectFocusSourceContext-CkEzQQuS.js";import"./useSlotProps-BxoN6Ngi.js";import"./Popover-BMqsxUWf.js";import"./Portal-BnIuM8fI.js";import"./useTheme-BOBtT2jy.js";import"./utils-BfQMhbrI.js";import"./getReactElementRef-Bu5ztPH_.js";import"./mergeSlotProps-D3ysGMzd.js";import"./Modal-BLm5jJSA.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-d2KdaIXW.js";import"./Fade-DSnDEZAS.js";import"./Paper-DItThqQR.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-BLJa4uF-.js";import"./useControlled-bGz3rx1x.js";import"./index-DTOgLFp5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-CbXN63JR.js";import"./index-CdpkDYk8.js";import"./index-MVgG_W0q.js";import"./index-CNxBg9jV.js";import"./Tooltip-DJPXIvPn.js";import"./Button-C0W4qkW3.js";import"./index-CpPYvARE.js";import"./Box-C-laOXss.js";import"./Grid-H3BbQIAa.js";import"./isMuiElement-DmQ9ksBX.js";import"./styled-CFcWM8GC.js";import"./Stack-CGeqqk3E.js";import"./Container-CKDHRnu-.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-h3SNShN9.js";import"./FormHelperText-QQ30NCrd.js";import"./FormControlLabel-7-GNWYbP.js";import"./Typography-Cf-IzA9C.js";import"./Switch-Hx6cVbaz.js";import"./SwitchBase-Dg3Sp_XB.js";import"./Radio-EOTy38PV.js";import"./RadioGroup-BYYGdiel.js";import"./FormGroup-DVjPfqDb.js";import"./Divider-DLJKMQ6T.js";import"./Table-B1Qsaout.js";import"./TableRow-DOTBpkLK.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => {
    const [page, setPage] = useState(args.page);
    useEffect(() => {
      setPage(args.page);
    }, [args.page]);
    return <TablePagination {...args} page={page} onPageChange={(event, page) => {
      setPage(page);
    }} />;
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => {
    const [page, setPage] = useState(args.page);
    useEffect(() => {
      setPage(args.page);
    }, [args.page]);
    return <Table role="presentation">
        <TableFooter>
          <TableRow>
            <TablePagination {...args} page={page} onPageChange={(event, page) => {
            setPage(page);
          }} />
          </TableRow>
        </TableFooter>
      </Table>;
  },
  args: {
    component: undefined
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => <TablePagination {...args} />,
  args: {
    rowsPerPageOptions: []
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: (args: TablePaginationProps) => <TablePagination {...args} />,
  args: {
    rowsPerPage: -1,
    rowsPerPageOptions: [-1]
  }
}`,...n.parameters?.docs?.source}}};const Nr=["_TablePagination","_AsPartOfTable","_FixedRowsPerPage","_ShowAll"];export{p as _AsPartOfTable,i as _FixedRowsPerPage,n as _ShowAll,a as _TablePagination,Nr as __namedExportsOrder,Mr as default};
