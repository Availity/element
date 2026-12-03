import{r as s,j as e}from"./iframe-_h4UCIgr.js";import{a as t,T as P}from"./TablePagination-D-TJtNhQ.js";import{T as l}from"./Table-BKOQ2MZ2.js";import{T as d}from"./TableRow-DFSl4HC3.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-CcwlEbar.js";import"./memoTheme-BD6Yn4VQ.js";import"./styled-DZbfOPv9.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-Ds_8HMMD.js";import"./useSlot-D9D4tPR_.js";import"./mergeSlotProps-tY6kx6fR.js";import"./useForkRef-2QeDU_dE.js";import"./KeyboardArrowRight-YtSzd6ST.js";import"./createSvgIcon-CwizsPk9.js";import"./SvgIcon-Dk_gpPxC.js";import"./PaginationItem-B96MYz_H.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DL3Kve9w.js";import"./useTimeout-BdgxDSP8.js";import"./TransitionGroupContext-DlfeGn8z.js";import"./useEventCallback-CU7DVWsw.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-Dw_BmK3O.js";import"./CircularProgress-Dv7A-qUx.js";import"./OutlinedInput-BZWAAId9.js";import"./useFormControl-DO8Twx-8.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-CopzA1YC.js";import"./List-BSIjM6yE.js";import"./SelectFocusSourceContext-D09jXkxa.js";import"./useSlotProps-B2rNVdN1.js";import"./Popover-DxvAPaXN.js";import"./Portal-qbAv1iFA.js";import"./useTheme-CBpG4Gx9.js";import"./utils-DZI2lf7B.js";import"./getReactElementRef-DK_0n32d.js";import"./mergeSlotProps-DOybaUUv.js";import"./Modal-JOn6X412.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-1W2d4H_3.js";import"./Fade-Q9408SFh.js";import"./Paper-Cgz6UfOU.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-ihIxzxE0.js";import"./useControlled-CcrEast9.js";import"./index-Bgy1MwaD.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-BFTywDjE.js";import"./index-D6VynLpM.js";import"./index-MVgG_W0q.js";import"./index-D-yUpN2g.js";import"./Tooltip-C7-F6_H2.js";import"./Button-DCmWI0DZ.js";import"./index-ByWVzfB6.js";import"./Box-CxCfH9qQ.js";import"./Grid-CDmw0e0k.js";import"./isMuiElement-BQmmrQBM.js";import"./styled-DQCR9wc6.js";import"./Stack-BtGw86or.js";import"./Container-Dfv_4Z8E.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cf6d0mXG.js";import"./FormHelperText-vymuTF-R.js";import"./FormControlLabel-BPvSAD3q.js";import"./Typography-Bahmrjwa.js";import"./Switch-BOMpNOgC.js";import"./SwitchBase-D9P-EiZF.js";import"./Radio-BUJub7n3.js";import"./RadioGroup-2GeVnAlH.js";import"./FormGroup-c7cTvNXd.js";import"./Divider-BGuQ5Jd7.js";import"./Table-C7pJYe9c.js";import"./TableRow-EpmeQTfP.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
