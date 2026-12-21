import{r as s,j as e}from"./iframe-Ck8A6HX2.js";import{a as t,T as P}from"./TablePagination-Akd73sSE.js";import{T as l}from"./Table-CpcdhRA4.js";import{T as d}from"./TableRow-DT6k2L8U.js";import"./preload-helper-PPVm8Dsz.js";import"./TableCell-LOgPgxj5.js";import"./memoTheme-BWeR59qY.js";import"./styled-DhfmUvp6.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./index-8ef5ucSN.js";import"./useSlot-Y8JeHAnr.js";import"./mergeSlotProps-DJg9jxAN.js";import"./useForkRef-aEE3WoD_.js";import"./KeyboardArrowRight-fWNnxwsH.js";import"./createSvgIcon-CUYFey3A.js";import"./SvgIcon-Di9kDAUc.js";import"./PaginationItem-4j0W2dGG.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DTT-tqm8.js";import"./useTimeout-CTUA0El3.js";import"./TransitionGroupContext-Bdb3tNhS.js";import"./useEventCallback-BVhMiPD1.js";import"./isFocusVisible-B8k4qzLc.js";import"./IconButton-5J08Mj8n.js";import"./CircularProgress-D4quAWhU.js";import"./OutlinedInput-6_XMQhFj.js";import"./useFormControl-kjqOP8Uq.js";import"./formControlState-Dq1zat_P.js";import"./utils-DoM3o7-Q.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./debounce-Be36O1Ab.js";import"./MenuItem-BlwhQ1gZ.js";import"./List-o3uPzDQi.js";import"./SelectFocusSourceContext-DKUIWk9w.js";import"./useSlotProps-DnnyyIE9.js";import"./Popover-CUwGVoxl.js";import"./Portal-CYaS5XGM.js";import"./useTheme-B_L7pxW8.js";import"./utils-DmAOCkep.js";import"./getReactElementRef-BqhwdeVp.js";import"./mergeSlotProps-BV3wBvIY.js";import"./Modal-DMK21mOa.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-COHlsbEm.js";import"./Fade-DMuQn-N0.js";import"./Paper-oqRYs48d.js";import"./listItemIconClasses-BWL98Y3T.js";import"./listItemTextClasses-D_J2aVaO.js";import"./dividerClasses-qU9lkgJy.js";import"./Select-XHlx008q.js";import"./useControlled-BqgD9Bkf.js";import"./index-CS72TZ3_.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./Pagination-Dr7fGUwu.js";import"./index-viLoH8yL.js";import"./index-MVgG_W0q.js";import"./index-BxPUIkPp.js";import"./Tooltip-CA3rWo6c.js";import"./Button-CaTIQj5d.js";import"./index-BY38L2xC.js";import"./Box-C_ehpzQw.js";import"./Grid-B9LmbPyx.js";import"./isMuiElement-Bry5Ykw5.js";import"./styled-BXO3mcO8.js";import"./Stack-DnOMQL-S.js";import"./Container-DpdKrPQ_.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DapuE_e6.js";import"./FormHelperText-hm8rFvCa.js";import"./FormControlLabel--HuUm63J.js";import"./Typography-BzHr2_c_.js";import"./Switch-DeU4Rd5Z.js";import"./SwitchBase-DkLmuJE_.js";import"./Radio-DViAYTyu.js";import"./RadioGroup-D1IXINvf.js";import"./FormGroup-2n2zXivQ.js";import"./Divider-ZTdTwltZ.js";import"./Table-DpGGs_LN.js";import"./TableRow-DOub4Avj.js";const Mr={title:"Components/Table/TablePagination",component:t,tags:["autodocs"],args:{component:"div",count:50,page:0,rowsPerPage:10,rowsPerPageOptions:[5,10,25,{value:-1,label:"all"}],onPageChange:()=>null},parameters:{controls:{exclude:["align","padding","sortDirection","scope","size","variant"]}}},a={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})}},p={render:r=>{const[m,o]=s.useState(r.page);return s.useEffect(()=>{o(r.page)},[r.page]),e.jsx(l,{role:"presentation",children:e.jsx(P,{children:e.jsx(d,{children:e.jsx(t,{...r,page:m,onPageChange:(c,g)=>{o(g)}})})})})},args:{component:void 0}},i={render:r=>e.jsx(t,{...r}),args:{rowsPerPageOptions:[]}},n={render:r=>e.jsx(t,{...r}),args:{rowsPerPage:-1,rowsPerPageOptions:[-1]}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
