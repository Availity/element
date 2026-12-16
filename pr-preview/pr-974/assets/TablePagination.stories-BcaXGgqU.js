import{r as s,j as e}from"./iframe-Dh-fWUF0.js";import{a as t,T as P}from"./TablePagination-Dt8z3HK8.js";import{T as l}from"./Table-ByGIvgtk.js";import{T as d}from"./TableRow-OU8QNgDA.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-DOIvb04O.js";import"./memoTheme-DgWccMyk.js";import"./styled-9B1cU4XM.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-CE8vG9-9.js";import"./useSlot-BZgQaZ9n.js";import"./mergeSlotProps-DPC_DWPO.js";import"./useForkRef-D9qWmPFT.js";import"./KeyboardArrowRight-7NPTXCf0.js";import"./createSvgIcon-B_BC655n.js";import"./SvgIcon-BspBx8IX.js";import"./PaginationItem-DAnZ4dVO.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-B0jv5Pta.js";import"./useTimeout-DF4ULUML.js";import"./TransitionGroupContext-k3inM1uA.js";import"./useEventCallback-DY14pRI-.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-C7r_oq2w.js";import"./CircularProgress-FmV9bqU3.js";import"./OutlinedInput-DSFziOJ4.js";import"./useFormControl-DrSymo2o.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-CeavxCmO.js";import"./List-CUpbkGSB.js";import"./SelectFocusSourceContext-YWY6rCG-.js";import"./useSlotProps-BBxvGbmM.js";import"./Popover-D1wS_O0H.js";import"./Portal-Bsmgd8p8.js";import"./useTheme-BGx6lwNS.js";import"./utils-Dqt_a_8a.js";import"./getReactElementRef-DcjYD0D8.js";import"./mergeSlotProps-DSChS5Cf.js";import"./Modal-6MisMrV-.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-5-8SV1Ir.js";import"./Fade-bghSl7pS.js";import"./Paper-Dbew9Luy.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-CS4KuzwQ.js";import"./useControlled-B-RQaxia.js";import"./index-C6aZe7L5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-CwfkMnY-.js";import"./index-DQhyS6Hi.js";import"./index-MVgG_W0q.js";import"./index-BrccoWah.js";import"./Tooltip-3GV-OqDu.js";import"./Button-DueTLnw-.js";import"./index-TOGz-bBL.js";import"./Box-ftCmHUD3.js";import"./Grid-CzYK_i4-.js";import"./isMuiElement-CyTE-oyx.js";import"./styled-Cx3W2MIp.js";import"./Stack-ho7kIQCq.js";import"./Container-FznuqRp4.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DRZXfwSY.js";import"./FormHelperText-BR2fJJAV.js";import"./FormControlLabel-DwsfVjFd.js";import"./Typography-6GhpU__1.js";import"./Switch-BTeognSJ.js";import"./SwitchBase-DX7BnGFx.js";import"./Radio-BCaNSY_6.js";import"./RadioGroup-BzZk8Kc3.js";import"./FormGroup-BOyg3uxs.js";import"./Divider-CLY1TkCl.js";import"./Table-C9EYm46a.js";import"./TableRow-BOpya007.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
