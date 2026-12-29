import{r as s,j as e}from"./iframe-BIOp2dsK.js";import{a as t,T as P}from"./TablePagination-U6BjvwEi.js";import{T as l}from"./Table-4NJtq4yG.js";import{T as d}from"./TableRow-BjN9E5dU.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-Dkpscko0.js";import"./memoTheme-CIUgEW7X.js";import"./styled-bIfWbF-p.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-DgmiQppX.js";import"./useSlot-DluasTt1.js";import"./mergeSlotProps-XIpxx79H.js";import"./useForkRef-DRGlE2H1.js";import"./KeyboardArrowRight-DWtLRSWn.js";import"./createSvgIcon-DuQBhNCY.js";import"./SvgIcon-Bi4QIm5M.js";import"./PaginationItem-CqU5e8gq.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DoXjLN1v.js";import"./useTimeout-DZuqKdld.js";import"./TransitionGroupContext-TpA76NWh.js";import"./useEventCallback-BRz9cIOj.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-C5Z6Iwld.js";import"./CircularProgress-TGz2B6c2.js";import"./OutlinedInput-C73ibgrU.js";import"./useFormControl-BpbyXN4I.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-CM-umlfG.js";import"./List-9lShcC5d.js";import"./SelectFocusSourceContext-DIQWIet3.js";import"./useSlotProps-DcORjga3.js";import"./Popover-Csq9NBzw.js";import"./Portal-DGkKN7kN.js";import"./useTheme-aLpOF3G1.js";import"./utils-cVqIgSov.js";import"./getReactElementRef-DZWBURwe.js";import"./mergeSlotProps-Cg9OdGOE.js";import"./Modal-DDp94so4.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-D0HPDMIF.js";import"./Fade-BG_jMIIq.js";import"./Paper-Bq4nlleA.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-DgYovzjR.js";import"./useControlled-Cycg5H0R.js";import"./index-CWc4Dg8c.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-Cb-4sW3y.js";import"./index-Dc6zm9ly.js";import"./index-MVgG_W0q.js";import"./index-BXc7-dA2.js";import"./Tooltip-pZ3UPOiC.js";import"./Button-w4lN1K1W.js";import"./index-CB8Tq9H5.js";import"./Box-DeNope5w.js";import"./Grid-wlyrueWT.js";import"./isMuiElement-B1dJuP25.js";import"./styled-BctHn2Gd.js";import"./Stack-yBBiVX6L.js";import"./Container-CsR7zARQ.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CwPKEN0e.js";import"./FormHelperText-mJ-3toDP.js";import"./FormControlLabel-CEDi6Zuk.js";import"./Typography-VWOwYhPD.js";import"./Switch-B3d0Tk1P.js";import"./SwitchBase-BHZZK0I9.js";import"./Radio-B9sq09hK.js";import"./RadioGroup-siErTLiB.js";import"./FormGroup-BclAxZOi.js";import"./Divider-wvKG7bpV.js";import"./Table-Bzbrq3C_.js";import"./TableRow-WKsSXzh4.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
