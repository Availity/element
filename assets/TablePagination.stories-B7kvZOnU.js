import{r as s,j as e}from"./iframe-CjYVgOKQ.js";import{a as t,T as P}from"./TablePagination-BChAiSoL.js";import{T as l}from"./Table-DdDgmIiI.js";import{T as d}from"./TableRow-DTIPW60j.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-QJFVWvJb.js";import"./memoTheme-DXDbR1Ob.js";import"./styled-1ZXil9aj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-B1TdZocj.js";import"./useSlot-CniDgRfQ.js";import"./mergeSlotProps-wAEdJYg4.js";import"./useForkRef-D9KCI3Zz.js";import"./KeyboardArrowRight-CHEWiPDt.js";import"./createSvgIcon-COjD8Sl0.js";import"./SvgIcon-CU-JQjQx.js";import"./PaginationItem-B7B3_p77.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-Ir5SGJsO.js";import"./useTimeout-jLKso5Bg.js";import"./TransitionGroupContext-DsUR_LNg.js";import"./useEventCallback-DacZV53I.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-CFogPSUv.js";import"./CircularProgress-BWOMZEOb.js";import"./OutlinedInput-fzL98-UW.js";import"./useFormControl-BpqUPWxF.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-h1o0H1zS.js";import"./List-CJqocMSl.js";import"./SelectFocusSourceContext-sJjSz7pl.js";import"./useSlotProps-By21_Xj5.js";import"./Popover-DYaqiDia.js";import"./Portal-DwzLTAwH.js";import"./useTheme-DEUnZF1R.js";import"./utils-VSzR6mJa.js";import"./getReactElementRef-BwOAlnri.js";import"./mergeSlotProps-DKfggrKv.js";import"./Modal-CLlrglUS.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CJnYk4As.js";import"./Fade-nNkK7IyM.js";import"./Paper-VseMKZWB.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-CF8yFXRE.js";import"./useControlled-BOyp7n4s.js";import"./index-BWfOziND.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-B_3JAWuh.js";import"./index-CFX-FHIG.js";import"./index-MVgG_W0q.js";import"./index-CZwQdxRP.js";import"./Tooltip-CUqNkbjo.js";import"./Button-Bvrql1s5.js";import"./index-xan-Fk2j.js";import"./Box-DZWtj9Ce.js";import"./Grid-DHiHyyxl.js";import"./isMuiElement-CeT7eBh4.js";import"./styled-E0bSmdYt.js";import"./Stack-ANgzKhd0.js";import"./Container-CW8dvNop.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CrPjWl28.js";import"./FormHelperText-ByzFR5zb.js";import"./FormControlLabel-CmMd1tos.js";import"./Typography-BAZEBjqZ.js";import"./Switch-pWb000rK.js";import"./SwitchBase-Ou20M6iJ.js";import"./Radio-BwbgkKZb.js";import"./RadioGroup-PUqiRDxF.js";import"./FormGroup-cduQdokT.js";import"./Divider-CrRzqAGC.js";import"./Table-3Gwt8vxs.js";import"./TableRow-CwY3pEn3.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
