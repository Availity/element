import{r as s,j as e}from"./iframe-CgWeiHbC.js";import{a as t,T as P}from"./TablePagination-BNCXUKG1.js";import{T as l}from"./Table-COWXzZYN.js";import{T as d}from"./TableRow-CtcRS96V.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-DHDzmOWo.js";import"./memoTheme-BtMtmLbU.js";import"./styled-DmfqcmCP.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-C2JV-3WX.js";import"./useSlot-CfnrwJ4U.js";import"./mergeSlotProps-BhCmTjH5.js";import"./useForkRef-Dvphpy-p.js";import"./KeyboardArrowRight-agcwTCab.js";import"./createSvgIcon-DmsrPrJX.js";import"./SvgIcon-ZWAP-fM8.js";import"./PaginationItem-DsNhXZlr.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-wisSss3G.js";import"./useTimeout-BFEmfHkj.js";import"./TransitionGroupContext-rbrUiv46.js";import"./useEventCallback-C0nkACXQ.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-_fxSwIqW.js";import"./CircularProgress-BmnuVq1G.js";import"./OutlinedInput-Bcai2vME.js";import"./useFormControl-DTNbrzfK.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-DJw2dNCM.js";import"./List-CaX3lKM0.js";import"./SelectFocusSourceContext-B0ZvNLoq.js";import"./useSlotProps-6fSc2y7s.js";import"./Popover-fubFAev1.js";import"./Portal-BjozSVMb.js";import"./useTheme-X5UaMtsQ.js";import"./utils-Cv1TDHU1.js";import"./getReactElementRef-D5o7pnjc.js";import"./mergeSlotProps-B6haWt8A.js";import"./Modal-8YCnMRD_.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-zi02Jfa7.js";import"./Fade-CG3VH1Dz.js";import"./Paper-C8rTIiY9.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-kwXXw_ub.js";import"./useControlled-CZMR7u1a.js";import"./index-CiFcexdB.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-B59vbwZC.js";import"./index-CnYlYpan.js";import"./index-MVgG_W0q.js";import"./index-DdrKUElO.js";import"./Tooltip-CbJ6Du2u.js";import"./Button-D0Ms8rr7.js";import"./index-D8p15u05.js";import"./Box-HFFTLo3V.js";import"./Grid-Dmi2dGso.js";import"./isMuiElement-BmJOXm9M.js";import"./styled-CHpFePm4.js";import"./Stack-CrVJ2ImG.js";import"./Container-CTmYZ_kq.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C4n7HVZE.js";import"./FormHelperText-pNG7de0r.js";import"./FormControlLabel-CZPWlXse.js";import"./Typography-zQJFoIRd.js";import"./Switch-DnEzYeXx.js";import"./SwitchBase-DhZkWLPq.js";import"./Radio-DT-bNFge.js";import"./RadioGroup-DD5Rw4Xr.js";import"./FormGroup-BZaDMcfC.js";import"./Divider-BChgMu3Y.js";import"./Table-BFTg7k8J.js";import"./TableRow-lhu7aGjj.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
