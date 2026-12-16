import{r as s,j as e}from"./iframe-DIuMWNsk.js";import{a as t,T as P}from"./TablePagination-C1pN9Slu.js";import{T as l}from"./Table-g3j86-Lr.js";import{T as d}from"./TableRow-yj3ZagqH.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-DGOAaLVv.js";import"./memoTheme-BQyud-Lb.js";import"./styled-Cl5tDPc_.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-B0Klrgzf.js";import"./useSlot-CK7B-QrU.js";import"./mergeSlotProps-CO4LClqx.js";import"./useForkRef-VbJRJuDm.js";import"./KeyboardArrowRight-DDWPSCTi.js";import"./createSvgIcon-BESXs-lC.js";import"./SvgIcon-DxD84p0n.js";import"./PaginationItem-C8J7CT_-.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-C2Z2UXF_.js";import"./useTimeout-DeEsdBaK.js";import"./TransitionGroupContext-C_y3Si3m.js";import"./useEventCallback-C_YGY0Ny.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-BF8RiAiP.js";import"./CircularProgress-DUUXCTwb.js";import"./OutlinedInput-Ct3s-yyh.js";import"./useFormControl-pC6FUnVu.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-D-gj-8yF.js";import"./List-CKr2SV6G.js";import"./SelectFocusSourceContext-BJE2eBPW.js";import"./useSlotProps-ECY4T5nA.js";import"./Popover-Cw7B2lSe.js";import"./Portal-DSmt0nxq.js";import"./useTheme-C8HpTMJA.js";import"./utils-CC9yEPcX.js";import"./getReactElementRef-BAanBZOj.js";import"./mergeSlotProps-QHux2rq9.js";import"./Modal-CJakuted.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-DTXt6NWO.js";import"./Fade-DQuG7bi3.js";import"./Paper-BALVjJTi.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-B-BCcp5Q.js";import"./useControlled-xfmJL83u.js";import"./index-BqcHTYyq.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-NzKLMg7d.js";import"./index-B-DbRqTa.js";import"./index-MVgG_W0q.js";import"./index-NCGrCUlk.js";import"./Tooltip-Dega6Rjl.js";import"./Button-BNSiTbqS.js";import"./index-CQEdZrII.js";import"./Box-CwqCrppQ.js";import"./Grid-Cfcl0n7K.js";import"./isMuiElement-D9PmcuQn.js";import"./styled-CuEXrvZp.js";import"./Stack-CW04SMyr.js";import"./Container-C-ShaENB.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-D39We4vg.js";import"./FormHelperText-D7JayVf4.js";import"./FormControlLabel-pSZ4dRku.js";import"./Typography-Dh8bQSUH.js";import"./Switch-D_0Pby0B.js";import"./SwitchBase-BOqKdfZa.js";import"./Radio-DzB9EhDg.js";import"./RadioGroup-zwZMIC-3.js";import"./FormGroup-DDMDWw_O.js";import"./Divider-DFMN3o3C.js";import"./Table-BRkeI2f2.js";import"./TableRow-CJjV6d1-.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
